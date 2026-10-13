import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { imageAvailable } from "@/sites/restaurant-marseille/lib/images";
import { business, demoBanner, pages, settings, theme } from "@/sites/restaurant-marseille/site.config";

/** Image de partage (Open Graph / Twitter) générée au build à partir de site.config.ts : aucun fichier à fournir. */
export const alt = `${business.name} — ${business.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const c = theme.colors;

export default async function OpengraphImage() {
  // Sans photo du hero (démo en cours de préparation), l'image reste valide : texte seul sur la couleur de marque.
  const heroPath = pages.home.hero.image.src;
  const heroSrc = imageAvailable(heroPath)
    ? `data:image/${/\.png$/i.test(heroPath) ? "png" : "jpeg"};base64,${(await readFile(join(process.cwd(), "public", heroPath))).toString("base64")}`
    : null;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: c.brand }}>
        <div style={{ width: heroSrc ? 640 : 1200, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 56px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 72, height: 72, borderRadius: 18, background: "#FFFFFF", color: c.brand, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 800 }}>
              {business.name.charAt(0)}
            </div>
            <div style={{ color: "#FFFFFF", fontSize: 36, fontWeight: 800 }}>{business.name}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ color: "#FFFFFF", fontSize: 58, fontWeight: 800, lineHeight: 1.1 }}>{business.tagline}</div>
            <div style={{ color: c.onDarkMuted, fontSize: 28 }}>{pages.home.hero.reassurance}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", flexShrink: 0, whiteSpace: "nowrap", background: c.accentOnDark, color: c.brand, fontSize: 32, fontWeight: 800, padding: "14px 28px", borderRadius: 14 }}>{business.phone}</div>
            {settings.isDemo ? <div style={{ color: c.onDarkMuted, fontSize: 20, maxWidth: 260 }}>{demoBanner.text}</div> : null}
          </div>
        </div>
        {heroSrc ? <img src={heroSrc} alt="" width={560} height={630} style={{ width: 560, height: 630, objectFit: "cover" }} /> : null}
      </div>
    ),
    size,
  );
}
