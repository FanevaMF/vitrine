// Contrôle de parité de la refonte : chaque page HTML générée par une ancienne démo autonome (demoN/.next) doit être
// identique à sa version dans l'application commune (.next), une fois normalisés le préfixe /demo/<slug>, le domaine,
// les noms de fichiers hachés et les scripts internes de Next. Compare aussi le CSS chargé par chaque page.
// Prérequis : `next build` dans chaque demoN et à la racine. Usage : npm run parity [-- <slug>] [-- --verbose]
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { builtOrigin } from "./origin.mjs";

const SITES = [
  { legacy: "demo1", slug: "plombier-lyon" },
  { legacy: "demo2", slug: "restaurant-marseille" },
  { legacy: "demo3", slug: "paysagiste-lausanne" },
  { legacy: "demo4", slug: "dentiste-bruxelles" },
];
const NEW_ORIGIN = builtOrigin(); // domaine du build (canonical de l'accueil)
const args = process.argv.slice(2);
const verbose = args.includes("--verbose");
const only = args.filter((a) => !a.startsWith("--"));
const IGNORED = new Set(["_not-found.html", "_global-error.html"]);

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}

/** demoN/.next/server/app/fr/services.html -> "/fr/services" ; index.html -> "/". */
function oldPages(legacy) {
  const root = join(legacy, ".next/server/app");
  const map = new Map();
  for (const file of walk(root)) {
    const rel = relative(root, file);
    if (IGNORED.has(rel)) continue;
    const path = rel === "index.html" ? "/" : `/${rel.replace(/\.html$/, "")}`;
    map.set(path, file);
  }
  return map;
}

/** .next/server/app/demo/<slug>.html -> "/" ; .next/server/app/demo/<slug>/fr/services.html -> "/fr/services". */
function newPages(slug) {
  const map = new Map();
  const home = join(".next/server/app/demo", `${slug}.html`);
  if (existsSync(home)) map.set("/", home);
  const root = join(".next/server/app/demo", slug);
  for (const file of walk(root)) map.set(`/${relative(root, file).replace(/\.html$/, "")}`, file);
  return map;
}

const legacyOrigin = (legacy) => readFileSync(join(legacy, "site.config.ts"), "utf8").match(/url: "(https:\/\/[^"]+)"/)[1];

function normalize(html, { origin, base }) {
  let h = html;
  // Scripts internes de Next (charge utile RSC, chunks) : propres à chaque build. Le JSON-LD est conservé.
  h = h.replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, "");
  h = h.replace(/<link rel="(?:preload|modulepreload)"[^>]*\/?>/g, "");
  h = h.replace(/\/_next\/static\/[^"')\s]+/g, "/_next/static/@");
  h = h.replace(/[a-z_]+_[0-9a-f]{8}-module__[A-Za-z0-9_-]+__(variable|className)/g, "@font-$1");
  // Écart voulu : bouton « Retour » vers le site de l'offre dans le bandeau démo (et mise en page flex du bandeau).
  h = h.replace(/<a href="[^"]*" data-retour-offre=""[\s\S]*?<\/a>/g, "");
  h = h.replace(/on-dark flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-brand/g, "on-dark bg-brand");
  // Écart voulu : le lien « Vous voulez le même ? » du bandeau démo mène à la fiche du catalogue (avant : un e-mail).
  h = base
    ? h.split(`href="/exemples/${base.split("/").pop()}"`).join('href="@BANNER@"')
    : h.replace(/(<body[^>]*>[\s\S]{0,1500}?)href="mailto:[^"]*"/, '$1href="@BANNER@"');
  if (base) {
    h = h.split(`${NEW_ORIGIN}${base}`).join("@ORIGIN@");
    h = h.split(encodeURIComponent(base)).join("");
    h = h.replace(new RegExp(`${base}(?=["'?#<\\s\\\\])`, "g"), "/");
    h = h.split(`${base}/`).join("/");
    h = h.replace(/\/(icon|apple-icon|opengraph-image|twitter-image)-[a-z0-9]{6}/g, "/$1");
    // Écart voulu : image de partage servie par une route stable (share-image), Next suffixant opengraph-image dans un groupe.
    h = h.replace(/\/share-image(?=["?])/g, "/opengraph-image");
  } else {
    h = h.split(origin).join("@ORIGIN@");
  }
  // Identifiants React (useId) : dépendent de la profondeur de l'arbre, plus grande sous /demo/<slug>.
  h = h.replace(/_R_[a-z0-9]+_/g, "_R_@_");
  // Hachage des icônes et images de partage générées : dépend du chemin de la route, pas du contenu.
  h = h.replace(/\/(icon|apple-icon|opengraph-image|twitter-image)((?:\.[a-z]+)?)\?[^"&\s]+/g, "/$1$2?@");
  // Écart connu : favicon.ico n'est accepté qu'à la racine de app/ ; demo1 garde son icon.svg.
  h = h.replace(/<link rel="icon" href="\/favicon\.ico[^>]*\/>/g, "");
  h = h.replace(/@ORIGIN@\/(?=["<\s])/g, "@ORIGIN@");
  return h;
}

/** Feuilles de style chargées par la page (contenu normalisé, concaténé). */
function cssOf(html, nextDir) {
  const hrefs = [...html.matchAll(/<link rel="stylesheet" href="(\/_next\/static\/[^"]+\.css)"/g)].map((m) => m[1]);
  return hrefs
    .map((href) => readFileSync(join(nextDir, href.replace("/_next/", "")), "utf8"))
    .join("\n")
    .replace(/\/_next\/static\/media\/[^)"']+/g, "@media-file");
}

/** Sélecteurs de classes présents dans une feuille de style. */
const classSet = (css) => new Set([...css.matchAll(/\.(-?[_a-zA-Z][\w\\:/[\]().%#,-]*)/g)].map((m) => m[1].replace(/\\/g, "")));
const usedClasses = (html) => new Set([...html.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)).filter(Boolean));

function firstDifference(a, b) {
  const ta = a.split(/(?<=>)/), tb = b.split(/(?<=>)/);
  for (let i = 0; i < Math.max(ta.length, tb.length); i++) {
    if (ta[i] !== tb[i]) return { avant: (ta[i] ?? "∅").slice(0, 400), apres: (tb[i] ?? "∅").slice(0, 400) };
  }
  return null;
}

let failures = 0;
for (const { legacy, slug } of SITES) {
  if (only.length && !only.includes(slug)) continue;
  const base = `/demo/${slug}`;
  const origin = legacyOrigin(legacy);
  const before = oldPages(legacy), after = newPages(slug);
  const missing = [...before.keys()].filter((p) => !after.has(p));
  const extra = [...after.keys()].filter((p) => !before.has(p));
  let same = 0;
  const diffs = [];
  const cssIssues = new Set();
  for (const [path, oldFile] of before) {
    const newFile = after.get(path);
    if (!newFile) continue;
    const oldHtml = readFileSync(oldFile, "utf8"), newHtml = readFileSync(newFile, "utf8");
    const a = normalize(oldHtml, { origin }), b = normalize(newHtml, { base });
    if (a === b) same++;
    else diffs.push({ path, ...firstDifference(a, b) });
    // CSS : toute classe utilisée par l'ancienne page doit exister dans le nouveau CSS si elle existait dans l'ancien.
    const oldCss = classSet(cssOf(oldHtml, join(legacy, ".next"))), newCss = classSet(cssOf(newHtml, ".next"));
    for (const c of usedClasses(oldHtml)) if (oldCss.has(c) && !newCss.has(c)) cssIssues.add(c);
  }
  const ok = !missing.length && !extra.length && !diffs.length && !cssIssues.size;
  if (!ok) failures++;
  console.log(`\n${ok ? "✓" : "✗"} ${slug} (${legacy}) : ${same}/${before.size} pages identiques` +
    (missing.length ? ` · ${missing.length} manquantes` : "") + (extra.length ? ` · ${extra.length} en plus` : "") +
    (cssIssues.size ? ` · ${cssIssues.size} classes utilisées absentes du nouveau CSS` : ""));
  if (missing.length) console.log("  manquantes :", missing.join(", "));
  if (extra.length) console.log("  en plus :", extra.join(", "));
  if (cssIssues.size) console.log("  classes :", [...cssIssues].slice(0, 20).join(" "));
  for (const d of diffs.slice(0, verbose ? diffs.length : 3)) {
    console.log(`  ≠ ${d.path}\n    avant : ${d.avant}\n    après : ${d.apres}`);
  }
  if (!verbose && diffs.length > 3) console.log(`  … ${diffs.length - 3} autres pages différentes (--verbose)`);
}
console.log(failures ? `\n${failures} site(s) non conformes` : "\nParité complète");
process.exitCode = failures ? 1 : 0;
