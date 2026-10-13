import { ImageResponse } from "next/og";
import { theme } from "@/sites/agence/site.config";

/** Icône d'onglet générée depuis la palette : la vitrine du logo (aucun fichier à fournir). */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const c = theme.colors;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 18, background: c.ink }}>
        <div style={{ width: 36, height: 32, display: "flex", flexDirection: "column", borderRadius: 6, border: `4px solid ${c.accentOnDark}` }}>
          <div style={{ height: 8, borderBottom: `4px solid ${c.accentOnDark}` }} />
        </div>
      </div>
    ),
    size,
  );
}
