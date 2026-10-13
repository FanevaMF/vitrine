import { localeMeta, locales, type Locale } from "@/sites/paysagiste-lausanne/i18n/config";
import { slugs, type RouteKey } from "@/sites/paysagiste-lausanne/i18n/routes";
import { getContent } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import { projectIds, serviceIds } from "@/sites/paysagiste-lausanne/site.config";

/**
 * Données (légères, sérialisables) du sélecteur de langue. Le sélecteur est dans le layout, qui ignore la page affichée :
 * il retrouve la page équivalente à partir de l'adresse courante grâce à cette table (section + slug de l'élément).
 * Pour une nouvelle page à éléments traduits (ex. réalisations), ajouter une entrée dans `sections`.
 */
export type SwitchData = {
  languages: { lang: Locale; native: string; short: string; htmlLang: string }[];
  sections: { key: RouteKey; slugs: Record<Locale, string>; items?: Record<Locale, Record<string, string>> }[];
};

export async function buildSwitchData(): Promise<SwitchData> {
  const contents = await Promise.all(locales.map((l) => getContent(l)));
  const services = Object.fromEntries(
    locales.map((l, i) => [l, Object.fromEntries(serviceIds.map((id) => [id, contents[i].services.items[id].slug]))]),
  ) as Record<Locale, Record<string, string>>;
  const projects = Object.fromEntries(
    locales.map((l, i) => [l, Object.fromEntries(projectIds.map((id) => [id, contents[i].projects.items[id].slug]))]),
  ) as Record<Locale, Record<string, string>>;

  return {
    languages: locales.map((lang) => ({ lang, ...pick(localeMeta[lang]) })),
    sections: [
      ...(Object.keys(slugs) as Exclude<RouteKey, "home">[]).map((key) => ({ key, slugs: slugs[key], ...(key === "services" ? { items: services } : key === "projects" ? { items: projects } : {}) })),
    ],
  };
}

const pick = (m: (typeof localeMeta)[Locale]) => ({ native: m.native, short: m.short, htmlLang: m.htmlLang });
