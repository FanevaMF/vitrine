// Contrôle SEO du contenu : title 50–60 caractères, description 140–160, dans les 3 langues.
// Usage : npm run seo  (les fichiers de contenu n'importent que des types).
// Langues à vérifier : toutes par défaut, ou une liste en argument (ex. `npm run seo -- fr`).
const all = ["fr", "nl", "en"];
const wanted = process.argv.slice(2).filter((a) => all.includes(a));
const langs = wanted.length ? wanted : all;
const contents = Object.fromEntries(await Promise.all(langs.map(async (l) => [l, (await import(`../i18n/content/${l}.ts`))[l]])));

const rows = [];
for (const [lang, c] of Object.entries(contents)) {
  const add = (page, title, description) => rows.push({ lang, page, title, description });
  for (const k of ["home", "treatments", "emergency", "visit", "fees", "practice", "appointment", "contact", "legal", "privacy"]) {
    const seo = c[k].seo;
    add(k, seo.title, seo.description);
  }
  for (const [id, d] of Object.entries(c.treatments.items)) add(`treatment:${id}`, d.seoTitle, d.seoDescription);
}
let bad = 0;
for (const r of rows) {
  const t = [...r.title].length, d = [...r.description].length;
  const ok = t >= 50 && t <= 60 && d >= 140 && d <= 160;
  if (!ok) {
    bad++;
    console.log(`${r.lang} ${r.page.padEnd(20)} title ${String(t).padStart(3)}${t < 50 || t > 60 ? " ✗" : "  "}  desc ${String(d).padStart(3)}${d < 140 || d > 160 ? " ✗" : ""}  | ${r.title}`);
  }
}
console.log(`\n${rows.length - bad}/${rows.length} pages conformes`);
process.exitCode = bad ? 1 : 0;
