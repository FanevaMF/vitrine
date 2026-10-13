import type { MetadataRoute } from "next";
import { catalogue } from "@/sites/agence/catalogue";
import { absoluteUrl } from "@/sites/agence/url";

/**
 * Plan du site de l'offre seulement : les démos sont en noindex et n'y figurent pas. Le fichier n'est annoncé dans
 * robots.txt qu'une fois le site de l'offre indexable (sites/registry.ts).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/exemples", ...catalogue.map((e) => `/exemples/${e.slug}`), "/methode", "/offres", "/contact", "/mentions-legales", "/confidentialite"];
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
