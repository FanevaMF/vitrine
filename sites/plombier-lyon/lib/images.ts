import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Vrai si le fichier existe dans /public (vérifié au build, pages statiques).
 * Permet d'afficher un visuel de repli tant que les photos ne sont pas fournies : jamais d'image cassée.
 */
export function imageAvailable(src: string): boolean {
  if (!src.startsWith("/") || src.includes("..")) return false;
  return existsSync(path.join(process.cwd(), "public", src));
}

/** Ajoute à chaque réalisation la disponibilité de ses photos avant / après. */
export function withMediaAvailability<T extends { before: { src: string }; after: { src: string } }>(
  projects: ReadonlyArray<T>,
): Array<T & { available: { before: boolean; after: boolean } }> {
  return projects.map((p) => ({ ...p, available: { before: imageAvailable(p.before.src), after: imageAvailable(p.after.src) } }));
}
