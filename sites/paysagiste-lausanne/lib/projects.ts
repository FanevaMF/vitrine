import { projectIds, projects } from "@/sites/paysagiste-lausanne/site.config";
import { localeMeta, type Locale } from "@/sites/paysagiste-lausanne/i18n/config";
import { routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import type { Content } from "@/sites/paysagiste-lausanne/i18n/content/fr";
import type { RailProject } from "@/sites/paysagiste-lausanne/components/sections/ProjectsRail";

/** « 640 m² », « 4 semaines », « 3 jours » : chiffres selon la langue, unités du contenu. */
export function projectFacts(lang: Locale, c: Content, id: (typeof projectIds)[number]): string[] {
  const nf = new Intl.NumberFormat(localeMeta[lang].intl);
  const plural = new Intl.PluralRules(localeMeta[lang].intl);
  const p = projects[id];
  const unit = c.ui.units[p.duration.unit];
  return [
    `${nf.format(p.size.value)} ${c.ui.units[p.size.kind]}`,
    `${nf.format(p.duration.value)} ${plural.select(p.duration.value) === "one" ? unit.one : unit.other}`,
  ];
}

export function projectItems(lang: Locale, c: Content): RailProject[] {
  return projectIds.map((id) => {
    const t = c.projects.items[id];
    return { image: { src: projects[id].image, alt: t.imageAlt }, id, href: routePath(lang, "projects", t.slug), title: t.title, text: t.text, place: projects[id].place, season: projects[id].season, facts: projectFacts(lang, c, id) };
  });
}

export function projectIdFromSlug(c: Content, slug: string) {
  return projectIds.find((id) => c.projects.items[id].slug === slug);
}
