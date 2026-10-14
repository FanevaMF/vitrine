import type { MetadataRoute } from "next";
import { localeMeta, locales } from "@/sites/tailleur-luxembourg/i18n/config";
import { pathsInAllLocales, type RouteKey } from "@/sites/tailleur-luxembourg/i18n/routes";
import { getContent } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import { pieceIds } from "@/sites/tailleur-luxembourg/site.config";
import { absoluteUrl } from "@/core/lib/utils";

const pages: RouteKey[] = ["home", "bespoke", "craft", "cloths", "wedding", "alterations", "appointment", "contact", "legal", "privacy"];

/** Une entrée par page ET par langue, chacune avec ses équivalents (hreflang). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const contents = Object.fromEntries(await Promise.all(locales.map(async (l) => [l, await getContent(l)]))) as Record<(typeof locales)[number], Awaited<ReturnType<typeof getContent>>>;
  const entry = (paths: Record<(typeof locales)[number], string>) =>
    locales.map((lang) => ({
      url: absoluteUrl(paths[lang]),
      alternates: { languages: Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, absoluteUrl(paths[l])])) },
    }));

  return [
    ...pages.flatMap((key) => entry(pathsInAllLocales(key))),
    ...pieceIds.flatMap((id) => entry(pathsInAllLocales("bespoke", (l) => [contents[l].pieces.items[id].slug]))),
  ];
}
