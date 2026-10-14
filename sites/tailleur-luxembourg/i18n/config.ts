/**
 * Langues du site. Une langue = un préfixe d'URL (/fr, /de, /en), une balise Intl (formats luxembourgeois) et un fichier
 * de contenu (i18n/content/<langue>.ts). Ajouter une langue : l'ajouter ici, créer son fichier de contenu
 * (TypeScript refuse un fichier incomplet) et renseigner ses adresses dans i18n/routes.ts.
 */
export const locales = ["fr", "de", "en"] as const;
export type Locale = (typeof locales)[number];

/** Langue servie par défaut (et pour x-default dans hreflang). */
export const defaultLocale: Locale = "fr";

export const localeMeta: Record<Locale, { intl: string; htmlLang: string; og: string; native: string; short: string }> = {
  fr: { intl: "fr-LU", htmlLang: "fr-LU", og: "fr_LU", native: "Français", short: "FR" },
  de: { intl: "de-LU", htmlLang: "de-LU", og: "de_LU", native: "Deutsch", short: "DE" },
  en: { intl: "en-GB", htmlLang: "en-LU", og: "en_GB", native: "English", short: "EN" },
};

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Choisit la langue d'après l'en-tête Accept-Language (premier visiteur sur « / » seulement ; aucun cookie). */
export function matchLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const wanted = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { code: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .filter((l) => l.code && !Number.isNaN(l.q))
    .sort((a, b) => b.q - a.q);
  for (const { code } of wanted) if (hasLocale(code)) return code;
  return defaultLocale;
}
