import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";

const routes = ["/", "/la-carte", "/le-chef", "/reserver", "/privatisation", "/infos-pratiques", "/mentions-legales", "/confidentialite"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: absoluteUrl(path) }));
}
