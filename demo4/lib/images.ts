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
