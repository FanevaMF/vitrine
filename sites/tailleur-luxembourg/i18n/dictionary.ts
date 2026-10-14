import { lang as currentLang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "@/sites/tailleur-luxembourg/i18n/config";
import type { Content } from "@/sites/tailleur-luxembourg/i18n/content/fr";

/** Chargement à la demande : seule la langue de la page est incluse dans le rendu (jamais envoyée au navigateur). */
const loaders: Record<Locale, () => Promise<Content>> = {
  fr: () => import("./content/fr").then((m) => m.fr),
  de: () => import("./content/de").then((m) => m.de),
  en: () => import("./content/en").then((m) => m.en),
};

/** Langue de la requête en cours (segment [lang]) ; 404 si elle n'existe pas. */
export async function getLocale(): Promise<Locale> {
  const value = await currentLang();
  if (!hasLocale(value)) notFound();
  return value;
}

export const getContent = async (lang?: Locale): Promise<Content> => loaders[lang ?? (await getLocale())]();
export type { Content };
