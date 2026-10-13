import { ImageResponse } from "next/og";
import { theme } from "@/sites/paysagiste-lausanne/site.config";
import { LogoMark } from "@/sites/paysagiste-lausanne/components/brand/LogoMark";

/** Icône d'onglet générée depuis site.config.ts : logo (arche et terrasses) (aucun fichier à dupliquer). */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "transparent" }}>
        <LogoMark bg={theme.colors.brand} fg={theme.colors.accent} size={60} />
      </div>
    ),
    size,
  );
}
