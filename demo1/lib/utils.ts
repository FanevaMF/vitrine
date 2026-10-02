import { business } from "@/site.config";

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** URL absolue à partir d'un chemin ("/services" -> "https://domaine/services"). */
export function absoluteUrl(path = "/"): string {
  return new URL(path, business.url).toString();
}

/** Remplace les marqueurs {cle} dans un gabarit. */
export function fillTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

/** Lien externe/protocole (tel:, mailto:, http) vs lien interne. */
export function isInternalHref(href: string): boolean {
  return href.startsWith("/") || href.startsWith("#");
}
