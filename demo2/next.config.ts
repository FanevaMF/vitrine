import type { NextConfig } from "next";
import { settings } from "./site.config";

const nextConfig: NextConfig = {
  async headers() {
    if (settings.indexable) return [];
    // Démo : noindex sur toutes les réponses (pages, sitemap, images), lisible car robots.txt autorise le crawl.
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
