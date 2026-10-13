import { ImageResponse } from "next/og";
import { theme } from "@/sites/dentiste-bruxelles/site.config";
import { orbGradient as orb } from "@/sites/dentiste-bruxelles/lib/brand";

/** Icône iOS (écran d'accueil) : la sphère du logo sur fond lait. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: theme.colors.bg }}>
        <div style={{ width: 132, height: 132, borderRadius: 66, backgroundImage: orb }} />
      </div>
    ),
    size,
  );
}
