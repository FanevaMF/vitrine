import { ImageResponse } from "next/og";
import { business, theme } from "@/sites/restaurant-marseille/site.config";

/** Icône iOS (écran d'accueil) générée depuis le logo : initiale du nom sur la couleur de marque. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: theme.colors.brand, color: "#FFFFFF", fontSize: 112, fontWeight: 800 }}>
        {business.name.charAt(0)}
      </div>
    ),
    size,
  );
}
