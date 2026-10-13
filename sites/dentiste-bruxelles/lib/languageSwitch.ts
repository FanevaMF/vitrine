import { localeMeta, locales, type Locale } from "@/sites/dentiste-bruxelles/i18n/config";
import { slugs, type RouteKey } from "@/sites/dentiste-bruxelles/i18n/routes";
import { getContent } from "@/sites/dentiste-bruxelles/i18n/dictionary";
import { treatmentIds } from "@/sites/dentiste-bruxelles/site.config";

/**
 * Données (légères, sérialisables) du sélecteur de langue. Le sélecteur est dans le layout, qui ignore la page affichée :
 * il retrouve la page équivalente à partir de l'adresse courante grâce à cette table (section + slug de l'élément).
 * Pour une nouvelle page à éléments traduits, ajouter ses slugs dans `items`.
 */
export type SwitchData = {
  languages: { lang: Locale; native: string; short: string; htmlLang: string }[];
  sections: { key: RouteKey; slugs: Record<Locale, string>; items?: Record<Locale, Record<string, string>> }[];
};

export async function buildSwitchData(): Promise<SwitchData> {
  const contents = await Promise.all(locales.map((l) => getContent(l)));
  const treatments = Object.fromEntries(
    locales.map((l, i) => [l, Object.fromEntries(treatmentIds.map((id) => [id, contents[i].treatments.items[id].slug]))]),
  ) as Record<Locale, Record<string, string>>;

  return {
    languages: locales.map((lang) => ({ lang, ...pick(localeMeta[lang]) })),
    sections: (Object.keys(slugs) as Exclude<RouteKey, "home">[]).map((key) => ({ key, slugs: slugs[key], ...(key === "treatments" ? { items: treatments } : {}) })),
  };
}

const pick = (m: (typeof localeMeta)[Locale]) => ({ native: m.native, short: m.short, htmlLang: m.htmlLang });
