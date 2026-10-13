import type { MetadataRoute } from "next";
import { agency } from "@/sites/registry";
import { absoluteUrl } from "@/sites/agence/url";

/**
 * Un seul robots.txt pour toute l'application. Pas de « Disallow: / » pour les démos : un robot bloqué ne lirait jamais
 * leur noindex (meta + X-Robots-Tag) et pourrait indexer les URL découvertes par des liens (T17).
 */
export default function robots(): MetadataRoute.Robots {
  const rules = { userAgent: "*", allow: "/", disallow: ["/api/", "/demo/*/api/"] };
  return agency.indexable ? { rules, sitemap: absoluteUrl("/sitemap.xml") } : { rules };
}
