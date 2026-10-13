import { ImageResponse } from "next/og";
import { theme } from "@/sites/paysagiste-lausanne/site.config";
import { LogoMark } from "@/sites/paysagiste-lausanne/components/brand/LogoMark";

/** Icône iOS (écran d'accueil) générée depuis le logo : logo (arche et terrasses). */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: theme.colors.bg }}>
        <LogoMark bg={theme.colors.brand} fg={theme.colors.accent} size={132} />
      </div>
    ),
    size,
  );
}
