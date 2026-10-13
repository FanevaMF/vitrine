// Contrôle SEO de toutes les pages générées (site de l'offre et démos), d'après le HTML réel de `next build` :
// title 50–60 caractères, description 140–160, un seul h1, canonical présent, titles uniques par site.
// Prérequis : `npm run build`. Usage : npm run seo [-- <site>] [-- --verbose]   (<site> : agence ou un slug de démo)
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const APP = ".next/server/app";
const args = process.argv.slice(2);
const verbose = args.includes("--verbose");
const only = args.filter((a) => !a.startsWith("--"));
const IGNORED = /(^|\/)_(not-found|global-error)\.html$/;

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}

/** Chaque page HTML rangée par site : /demo/<slug>/… -> <slug>, le reste -> agence. */
const bySite = new Map();
for (const file of walk(APP)) {
  const rel = relative(APP, file);
  if (IGNORED.test(rel)) continue;
  const site = rel.startsWith("demo/") ? rel.split("/")[1].replace(/\.html$/, "") : "agence";
  if (!bySite.has(site)) bySite.set(site, []);
  bySite.get(site).push({ path: `/${rel.replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "")}`, file });
}

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const len = (s) => [...s].length;

let failing = 0;
for (const [site, pages] of [...bySite].sort(([a], [b]) => (a === "agence" ? -1 : b === "agence" ? 1 : a.localeCompare(b)))) {
  if (only.length && !only.includes(site)) continue;
  const problems = [];
  const titles = new Map();
  for (const { path, file } of pages.sort((a, b) => a.path.localeCompare(b.path))) {
    const html = readFileSync(file, "utf8");
    const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
    const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
    const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
    const canonical = /<link rel="canonical" href="https?:\/\/[^"]+"/.test(html);
    const issues = [];
    if (len(title) < 50 || len(title) > 60) issues.push(`title ${len(title)}`);
    if (len(description) < 140 || len(description) > 160) issues.push(`description ${len(description)}`);
    if (h1 !== 1) issues.push(`${h1} h1`);
    if (!canonical) issues.push("sans canonical");
    titles.set(title, [...(titles.get(title) ?? []), path]);
    if (issues.length) problems.push({ path, title, issues });
  }
  const duplicates = [...titles].filter(([, paths]) => paths.length > 1);
  const ok = !problems.length && !duplicates.length;
  if (!ok) failing++;
  console.log(`\n${ok ? "✓" : "✗"} ${site} : ${pages.length - problems.length}/${pages.length} pages conformes${duplicates.length ? ` · ${duplicates.length} title(s) en double` : ""}`);
  for (const p of problems.slice(0, verbose ? problems.length : 6)) console.log(`  ${p.path.padEnd(48)} ${p.issues.join(", ").padEnd(28)} | ${p.title}`);
  if (!verbose && problems.length > 6) console.log(`  … ${problems.length - 6} autres (--verbose)`);
  for (const [title, paths] of duplicates) console.log(`  double : « ${title} » sur ${paths.join(", ")}`);
}
console.log(failing ? `\n${failing} site(s) avec des écarts` : "\nToutes les pages sont conformes");
process.exitCode = failing ? 1 : 0;
