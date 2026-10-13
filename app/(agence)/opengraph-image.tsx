import { ImageResponse } from "next/og";
import { brand, theme } from "@/sites/agence/site.config";
import { home } from "@/sites/agence/content";
import { catalogue } from "@/sites/agence/catalogue";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${brand.name} — ${home.seo.title}`;

/** Image de partage du site de l'offre, générée depuis la config et le catalogue (palettes des démos en pastilles). */
export default function OpenGraphImage() {
  const c = theme.colors;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: c.bg, color: c.ink }}>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: c.accent }}>{brand.name}</div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02, maxWidth: 980 }}>
          {`${home.hero.titleStart} ${home.hero.titleHighlight}.`}
        </div>
        <div style={{ display: "flex", gap: 18 }}>
          {catalogue.map((e) => (
            <div key={e.slug} style={{ display: "flex", gap: 0 }}>
              {e.palette.map((p) => (
                <div key={p.label} style={{ width: 44, height: 44, borderRadius: 22, background: p.hex, border: `3px solid ${c.bg}`, marginLeft: -8 }} />
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
