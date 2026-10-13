import type { NextConfig } from "next";
import { agency, sites } from "./sites/registry";

// Adresses traduites des sites multilingues (/demo/paysagiste-lausanne/de/leistungen est servi par …/[lang]/services).
const routing = sites.flatMap((s) => (s.i18n ? [s.i18n.routing()] : []));
const NOINDEX = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig: NextConfig = {
  async rewrites() {
    return routing.flatMap((r) => r.rewrites);
  },
  async redirects() {
    // /demo seul n'est pas une page : le catalogue présente les démos.
    return [{ source: "/demo", destination: "/exemples", permanent: false }, ...routing.flatMap((r) => r.redirects)];
  },
  async headers() {
    // noindex sur toutes les réponses (pages, sitemap, images), lisible car robots.txt autorise le crawl (T17).
    if (!agency.indexable) return [{ source: "/:path*", headers: NOINDEX }];
    return sites.filter((s) => !s.indexable).map((s) => ({ source: `${s.base}/:path*`, headers: NOINDEX }));
  },
};

export default nextConfig;
