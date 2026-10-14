import { ImageResponse } from "next/og";
import { theme } from "@/sites/tailleur-luxembourg/site.config";

/** Icône d'onglet générée depuis le thème : le monogramme « AP » dans un anneau doré (aucun fichier à fournir). */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const c = theme.colors;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 32, background: c.bg, border: `3px solid ${c.accent}`, color: c.ivory, fontSize: 26, fontWeight: 700, letterSpacing: -1 }}>
        AP
      </div>
    ),
    size,
  );
}
