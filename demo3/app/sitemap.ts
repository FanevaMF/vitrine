import type { MetadataRoute } from "next";
import { localeMeta, locales } from "@/i18n/config";
import { pathsInAllLocales, type RouteKey } from "@/i18n/routes";
import { getContent } from "@/i18n/dictionary";
import { projectIds, serviceIds } from "@/site.config";
import { absoluteUrl } from "@/lib/utils";

const pages: RouteKey[] = ["home", "services", "projects", "seasons", "area", "about", "quote", "contact", "legal", "privacy"];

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
    ...projectIds.flatMap((id) => entry(pathsInAllLocales("projects", (l) => [contents[l].projects.items[id].slug]))),
    ...serviceIds.flatMap((id) => entry(pathsInAllLocales("services", (l) => [contents[l].services.items[id].slug]))),
  ];
}
