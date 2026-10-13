// Contrôle des ressources et des liens internes de toutes les pages générées, sur un serveur lancé :
// images (y compris l'optimiseur /_next/image), icônes, CSS, polices préchargées, images de partage, liens <a> internes.
// Chaque ressource doit répondre 200 avec le bon type ; chaque lien interne doit aboutir à une page 200 (redirections suivies).
// Complète `npm run parity`, qui compare le HTML mais ne vérifie pas que les fichiers sont servis.
// Prérequis : `npm run build && npm run start`. Usage : npm run check:assets [-- http://localhost:3000]
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { builtOrigin } from "./origin.mjs";

const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const APP = ".next/server/app";
const PLATFORM = builtOrigin(); // domaine du build : les URL absolues du HTML y renvoient

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}

const decode = (s) => s.replace(/&amp;/g, "&");
/** Adresse locale (chemin + requête) ou null si externe / non vérifiable. */
function local(url) {
  const u = decode(url.trim());
  if (!u || /^(mailto:|tel:|data:|#|javascript:)/.test(u)) return null;
  if (u.startsWith(PLATFORM)) return u.slice(PLATFORM.length) || "/";
  if (/^https?:\/\//.test(u) || u.startsWith("//")) return null;
  return u.startsWith("/") ? u : null;
}

const resources = new Map(); // url -> { kind, page }
const links = new Map();
const pages = walk(APP).filter((f) => !/_(not-found|global-error)\.html$/.test(f));
for (const file of pages) {
  const html = readFileSync(file, "utf8").replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "");
  const page = file.slice(APP.length).replace(/\.html$/, "").replace(/\/index$/, "") || "/";
  const add = (map, url, kind) => {
    const u = local(url);
    if (u && !map.has(u)) map.set(u, { kind, page });
  };
  for (const [, src] of html.matchAll(/<img[^>]*?\ssrc="([^"]+)"/g)) add(resources, src, "image");
  for (const [, set] of html.matchAll(/\ssrcSet="([^"]+)"/gi)) for (const part of set.split(",")) add(resources, part.trim().split(/\s+/)[0], "image");
  for (const [, rel, href] of html.matchAll(/<link rel="([^"]+)"[^>]*?href="([^"]+)"/g)) {
    if (/icon/.test(rel)) add(resources, href, "image");
    else if (rel === "stylesheet") add(resources, href, "css");
  }
  for (const [, href] of html.matchAll(/<link rel="preload" href="([^"]+)" as="font"/g)) add(resources, href, "font");
  for (const [, content] of html.matchAll(/<meta (?:property|name)="(?:og|twitter):image" content="([^"]+)"/g)) add(resources, content, "image");
  for (const [, href] of html.matchAll(/<a[^>]*?\shref="([^"]+)"/g)) add(links, href.split("#")[0] || "", "page");
}

const TYPES = { image: /^image\//, css: /^text\/css/, font: /^font\/|application\/(font|octet-stream)/ };
async function check(url, { kind }) {
  try {
    const res = await fetch(`${BASE}${url}`, { redirect: kind === "page" ? "follow" : "manual" });
    const type = res.headers.get("content-type") ?? "";
    await res.arrayBuffer();
    if (res.status !== 200) return `${res.status}${res.headers.get("location") ? ` → ${res.headers.get("location")}` : ""}`;
    if (kind !== "page" && !TYPES[kind].test(type)) return `type ${type || "absent"}`;
    if (kind === "page" && !type.startsWith("text/html")) return `type ${type}`;
    return null;
  } catch (e) {
    return `erreur ${e.message}`;
  }
}

/** Exécute les vérifications par lots (le serveur local n'aime pas 500 requêtes simultanées). */
async function run(map) {
  const entries = [...map];
  const failures = [];
  for (let i = 0; i < entries.length; i += 8) {
    const batch = entries.slice(i, i + 8);
    const results = await Promise.all(batch.map(([url, info]) => check(url, info)));
    results.forEach((problem, j) => problem && failures.push({ url: batch[j][0], page: batch[j][1].page, problem }));
  }
  return failures;
}

const resourceFailures = await run(resources);
const linkFailures = await run(links);
console.log(`${pages.length} pages · ${resources.size} ressources : ${resources.size - resourceFailures.length} servies · ${links.size} liens internes : ${links.size - linkFailures.length} valides`);
for (const f of [...resourceFailures, ...linkFailures].slice(0, 40)) console.log(`  ✗ ${f.url}  (${f.problem})  vu sur ${f.page}`);
const total = resourceFailures.length + linkFailures.length;
if (total > 40) console.log(`  … ${total - 40} autres`);
console.log(total ? `\n${total} problème(s)` : "\nToutes les ressources et tous les liens internes répondent");
process.exitCode = total ? 1 : 0;
