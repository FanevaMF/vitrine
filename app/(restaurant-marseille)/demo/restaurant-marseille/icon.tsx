import { ImageResponse } from "next/og";
import { business, theme } from "@/sites/restaurant-marseille/site.config";

/** Icône d'onglet générée depuis site.config.ts : initiale du nom sur la couleur de marque (aucun fichier à dupliquer). */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 14, background: theme.colors.brand, color: "#FFFFFF", fontSize: 40, fontWeight: 800 }}>
        {business.name.charAt(0)}
      </div>
    ),
    size,
  );
}
