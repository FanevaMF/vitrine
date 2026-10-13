import { SITE_BASE } from "@/sites/restaurant-marseille/base";
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/core/lib/utils";

const routes = [SITE_BASE, `${SITE_BASE}/la-carte`, `${SITE_BASE}/le-chef`, `${SITE_BASE}/reserver`, `${SITE_BASE}/privatisation`, `${SITE_BASE}/infos-pratiques`, `${SITE_BASE}/mentions-legales`, `${SITE_BASE}/confidentialite`];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: absoluteUrl(path) }));
}
