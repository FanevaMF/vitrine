import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/utils";
import { settings } from "@/site.config";

export default function robots(): MetadataRoute.Robots {
  if (!settings.indexable) {
    // Pas de « Disallow: / » : un robot bloqué ne lirait jamais le noindex des pages et pourrait
    // indexer les URL découvertes par des liens. Le noindex (meta + en-tête X-Robots-Tag) suffit.
    return { rules: { userAgent: "*", allow: "/", disallow: "/api/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
