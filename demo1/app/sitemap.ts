import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";
import { services } from "@/site.config";

const staticRoutes = ["/", "/services", "/realisations", "/a-propos", "/contact", "/mentions-legales", "/confidentialite"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes, ...services.map((s) => `/services/${s.slug}`)].map((path) => ({
    url: absoluteUrl(path),
  }));
}
