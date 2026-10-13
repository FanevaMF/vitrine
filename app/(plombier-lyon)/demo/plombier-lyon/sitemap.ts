import { SITE_BASE } from "@/sites/plombier-lyon/base";
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/core/lib/utils";
import { services } from "@/sites/plombier-lyon/site.config";

const staticRoutes = [SITE_BASE, `${SITE_BASE}/services`, `${SITE_BASE}/realisations`, `${SITE_BASE}/a-propos`, `${SITE_BASE}/contact`, `${SITE_BASE}/mentions-legales`, `${SITE_BASE}/confidentialite`];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes, ...services.map((s) => `${SITE_BASE}/services/${s.slug}`)].map((path) => ({
    url: absoluteUrl(path),
  }));
}
