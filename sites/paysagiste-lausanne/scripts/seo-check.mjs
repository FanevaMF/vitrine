// Contrôle SEO du contenu : title 50–60 caractères, description 140–160, dans les 3 langues.
// Usage : node --experimental-strip-types scripts/seo-check.mjs  (les fichiers de contenu n'importent que des types).
import { fr } from "../i18n/content/fr.ts";
import { en } from "../i18n/content/en.ts";
import { de } from "../i18n/content/de.ts";

const rows = [];
for (const [lang, c] of Object.entries({ fr, en, de })) {
  const add = (page, title, description) => rows.push({ lang, page, title, description });
  for (const k of ["home", "services", "contact", "projects", "seasonsPage", "area", "about", "quote", "legal", "privacy"]) {
    const seo = k === "home" ? c.home.seo : c[k].seo;
    add(k, seo.title, seo.description);
  }
  for (const [id, d] of Object.entries(c.serviceDetails)) add(`service:${id}`, d.seoTitle, d.seoDescription);
  for (const [id, d] of Object.entries(c.projectSeo)) add(`project:${id}`, d.seoTitle, d.seoDescription);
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
