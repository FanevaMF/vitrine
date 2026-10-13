import { PLATFORM_URL } from "@/sites/registry";

/**
 * Adresse publique de l'application, par ordre de priorité :
 * 1. NEXT_PUBLIC_SITE_URL (domaine définitif, à renseigner sur Vercel) ;
 * 2. VERCEL_PROJECT_PRODUCTION_URL (adresse « .vercel.app » fournie automatiquement par Vercel au build) ;
 * 3. PLATFORM_URL (espace réservé, sites/registry.ts).
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return PLATFORM_URL;
}

/** URL absolue à partir d'un chemin ("/exemples" -> "https://domaine/exemples"). */
export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl()).toString();
}
