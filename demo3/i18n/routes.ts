// Importé par next.config.ts : imports relatifs uniquement (l’alias « @/ » n’y est pas résolu).
import { defaultLocale, locales, type Locale } from "./config";

/**
 * Pages du site. La clé = le nom du dossier dans app/[lang]/ (adresse « interne »). L'adresse publique de chaque langue
 * est `slugs[clé][langue]` : le visiteur voit /de/leistungen, Next.js sert app/[lang]/services (réécriture dans
 * next.config.ts). Les liens et hreflang passent TOUJOURS par routePath() : jamais d'adresse écrite à la main.
 */
export const routeKeys = ["home", "services", "projects", "seasons", "area", "about", "quote", "contact", "legal", "privacy"] as const;
export type RouteKey = (typeof routeKeys)[number];
type PageKey = Exclude<RouteKey, "home">;

export const slugs: Record<PageKey, Record<Locale, string>> = {
  services: { fr: "prestations", en: "services", de: "leistungen" },
  projects: { fr: "realisations", en: "projects", de: "referenzen" },
  seasons: { fr: "calendrier-du-jardin", en: "garden-calendar", de: "gartenkalender" },
  area: { fr: "zone-intervention", en: "service-area", de: "einsatzgebiet" },
  about: { fr: "atelier", en: "studio", de: "atelier" },
  quote: { fr: "devis", en: "quote", de: "offerte" },
  contact: { fr: "contact", en: "contact", de: "kontakt" },
  legal: { fr: "impressum", en: "legal-notice", de: "impressum" },
  privacy: { fr: "protection-des-donnees", en: "privacy", de: "datenschutz" },
};

/** Adresse publique : routePath("de", "services", "trockenmauern") -> "/de/leistungen/trockenmauern". */
export function routePath(lang: Locale, key: RouteKey, ...rest: string[]): string {
  const base = key === "home" ? `/${lang}` : `/${lang}/${slugs[key][lang]}`;
  return rest.length ? `${base}/${rest.join("/")}` : base;
}

/** Même page dans chaque langue (hreflang, sélecteur de langue). `rest` peut différer selon la langue (slug traduit). */
export function pathsInAllLocales(key: RouteKey, rest: (lang: Locale) => string[] = () => []): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, routePath(l, key, ...rest(l))])) as Record<Locale, string>;
}

export const xDefault = (paths: Record<Locale, string>) => paths[defaultLocale];

/** Réécritures et redirections pour next.config.ts (générées depuis `slugs`, rien à maintenir à la main). */
export function localizedRouting() {
  const rewrites: { source: string; destination: string }[] = [];
  const redirects: { source: string; destination: string; permanent: boolean }[] = [];
  for (const lang of locales) {
    for (const key of Object.keys(slugs) as PageKey[]) {
      const slug = slugs[key][lang];
      if (slug === key) continue;
      rewrites.push({ source: `/${lang}/${slug}`, destination: `/${lang}/${key}` });
      rewrites.push({ source: `/${lang}/${slug}/:path*`, destination: `/${lang}/${key}/:path*` });
      // L'adresse interne ne doit pas devenir une seconde adresse publique (contenu dupliqué).
      redirects.push({ source: `/${lang}/${key}`, destination: `/${lang}/${slug}`, permanent: true });
      redirects.push({ source: `/${lang}/${key}/:path*`, destination: `/${lang}/${slug}/:path*`, permanent: true });
    }
  }
  return { rewrites, redirects };
}
