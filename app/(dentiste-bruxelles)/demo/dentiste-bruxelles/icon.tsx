import { ImageResponse } from "next/og";
import { orbGradient as orb } from "@/sites/dentiste-bruxelles/lib/brand";

/** Icône d'onglet générée depuis le thème : la sphère du logo (aucun fichier à fournir). */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 60, height: 60, borderRadius: 30, backgroundImage: orb }} />
      </div>
    ),
    size,
  );
}
