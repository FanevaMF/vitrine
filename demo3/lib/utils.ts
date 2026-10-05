import { business } from "@/site.config";

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * Adresse publique du site, par ordre de priorité :
 * 1. NEXT_PUBLIC_SITE_URL (domaine définitif, à renseigner sur Vercel) ;
 * 2. VERCEL_PROJECT_PRODUCTION_URL (adresse « .vercel.app » fournie automatiquement par Vercel au build) ;
 * 3. business.url de site.config.ts (développement local).
 */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return business.url;
}

/** URL absolue à partir d'un chemin ("/services" -> "https://domaine/services"). */
export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl()).toString();
}

/** Remplace les marqueurs {cle} dans un gabarit. */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

/** Lien externe/protocole (tel:, mailto:, http) vs lien interne. */
export function isInternalHref(href: string): boolean {
  return href.startsWith("/") || href.startsWith("#");
}
