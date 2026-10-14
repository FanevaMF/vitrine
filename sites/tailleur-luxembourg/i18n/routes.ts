// Importé par next.config.ts : imports relatifs uniquement (l’alias « @/ » n’y est pas résolu).
import { SITE_BASE } from "../base";
import { defaultLocale, locales, type Locale } from "./config";

/**
 * Pages du site. La clé = le nom du dossier dans app/[lang]/ (adresse « interne »). L'adresse publique de chaque langue
 * est `slugs[clé][langue]` : le visiteur voit /de/massanfertigung, Next.js sert app/[lang]/bespoke (réécriture dans
 * next.config.ts). Les liens et hreflang passent TOUJOURS par routePath() : jamais d'adresse écrite à la main.
 */
export const routeKeys = ["home", "bespoke", "craft", "cloths", "wedding", "alterations", "appointment", "contact", "legal", "privacy"] as const;
export type RouteKey = (typeof routeKeys)[number];
type PageKey = Exclude<RouteKey, "home">;

export const slugs: Record<PageKey, Record<Locale, string>> = {
  bespoke: { fr: "sur-mesure", de: "massanfertigung", en: "bespoke" },
  craft: { fr: "savoir-faire", de: "handwerk", en: "craft" },
  cloths: { fr: "etoffes", de: "stoffe", en: "cloths" },
  wedding: { fr: "mariage", de: "hochzeit", en: "wedding" },
  alterations: { fr: "retouches", de: "aenderungen", en: "alterations" },
  appointment: { fr: "rendez-vous", de: "termin", en: "appointment" },
  contact: { fr: "contact", de: "kontakt", en: "contact" },
  legal: { fr: "mentions-legales", de: "impressum", en: "legal-notice" },
  privacy: { fr: "confidentialite", de: "datenschutz", en: "privacy" },
};

/** Adresse publique : routePath("de", "bespoke", "anzug") -> "/de/massanfertigung/anzug". */
export function routePath(lang: Locale, key: RouteKey, ...rest: string[]): string {
  const base = key === "home" ? `${SITE_BASE}/${lang}` : `${SITE_BASE}/${lang}/${slugs[key][lang]}`;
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
      rewrites.push({ source: `${SITE_BASE}/${lang}/${slug}`, destination: `${SITE_BASE}/${lang}/${key}` });
      rewrites.push({ source: `${SITE_BASE}/${lang}/${slug}/:path*`, destination: `${SITE_BASE}/${lang}/${key}/:path*` });
      // L'adresse interne ne doit pas devenir une seconde adresse publique (contenu dupliqué).
      redirects.push({ source: `${SITE_BASE}/${lang}/${key}`, destination: `${SITE_BASE}/${lang}/${slug}`, permanent: true });
      redirects.push({ source: `${SITE_BASE}/${lang}/${key}/:path*`, destination: `${SITE_BASE}/${lang}/${slug}/:path*`, permanent: true });
    }
  }
  return { rewrites, redirects };
}
