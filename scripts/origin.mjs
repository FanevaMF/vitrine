// Domaine des URL absolues du dernier build, lu dans la canonical de l'accueil du site de l'offre : il suit
// NEXT_PUBLIC_SITE_URL / VERCEL_PROJECT_PRODUCTION_URL / PLATFORM_URL tels que Next les a résolus au build
// (les scripts ne chargent pas .env.local, Next si).
import { existsSync, readFileSync } from "node:fs";

const FALLBACK = "https://www.votredomaine.fr"; // PLATFORM_URL (sites/registry.ts)

export function builtOrigin(home = ".next/server/app/index.html") {
  if (!existsSync(home)) return FALLBACK;
  const canonical = readFileSync(home, "utf8").match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  return canonical ? new URL(canonical).origin : FALLBACK;
}
