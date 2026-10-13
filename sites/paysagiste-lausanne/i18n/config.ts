/**
 * Langues du site. Une langue = un préfixe d'URL (/fr, /en, /de), une balise Intl (formats suisses) et un fichier
 * de contenu (i18n/content/<langue>.ts). Ajouter une langue : l'ajouter ici, créer son fichier de contenu
 * (TypeScript refuse un fichier incomplet) et renseigner ses adresses dans i18n/routes.ts.
 */
export const locales = ["fr", "en", "de"] as const;
export type Locale = (typeof locales)[number];

/** Langue servie par défaut (et pour x-default dans hreflang). */
export const defaultLocale: Locale = "fr";

export const localeMeta: Record<Locale, { intl: string; htmlLang: string; og: string; native: string; short: string }> = {
  fr: { intl: "fr-CH", htmlLang: "fr-CH", og: "fr_CH", native: "Français", short: "FR" },
  en: { intl: "en-CH", htmlLang: "en-CH", og: "en_GB", native: "English", short: "EN" },
  de: { intl: "de-CH", htmlLang: "de-CH", og: "de_CH", native: "Deutsch", short: "DE" },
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
