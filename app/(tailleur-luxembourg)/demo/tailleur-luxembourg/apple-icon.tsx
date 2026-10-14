import { ImageResponse } from "next/og";
import { theme } from "@/sites/tailleur-luxembourg/site.config";

/** Icône iOS (écran d'accueil) : le monogramme « AP » dans un double anneau doré, sur fond nuit. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const c = theme.colors;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: c.bg }}>
        <div style={{ width: 140, height: 140, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 70, border: `3px solid ${c.accent}`, color: c.ivory, fontSize: 56, fontWeight: 700, letterSpacing: -2 }}>AP</div>
      </div>
    ),
    size,
  );
}
