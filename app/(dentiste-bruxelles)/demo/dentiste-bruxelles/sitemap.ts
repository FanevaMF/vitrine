import type { MetadataRoute } from "next";
import { localeMeta, locales } from "@/sites/dentiste-bruxelles/i18n/config";
import { pathsInAllLocales, type RouteKey } from "@/sites/dentiste-bruxelles/i18n/routes";
import { getContent } from "@/sites/dentiste-bruxelles/i18n/dictionary";
import { treatmentIds } from "@/sites/dentiste-bruxelles/site.config";
import { absoluteUrl } from "@/core/lib/utils";

const pages: RouteKey[] = ["home", "treatments", "visit", "emergency", "fees", "practice", "appointment", "contact", "legal", "privacy"];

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
    ...treatmentIds.flatMap((id) => entry(pathsInAllLocales("treatments", (l) => [contents[l].treatments.items[id].slug]))),
  ];
}
