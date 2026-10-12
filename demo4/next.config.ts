import type { NextConfig } from "next";
import { settings } from "./site.config";
import { localizedRouting } from "./i18n/routes";

const { rewrites, redirects } = localizedRouting();

const nextConfig: NextConfig = {
  // Adresses traduites : /nl/behandelingen est servi par app/[lang]/treatments (table dans i18n/routes.ts).
  async rewrites() {
    return rewrites;
  },
  async redirects() {
    return redirects;
  },
  async headers() {
    if (settings.indexable) return [];
    // Démo : noindex sur toutes les réponses (pages, sitemap, images), lisible car robots.txt autorise le crawl.
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
