import { ImageResponse } from "next/og";
import { business, settings, theme } from "@/sites/tailleur-luxembourg/site.config";
import { getContent } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import type { Locale } from "@/sites/tailleur-luxembourg/i18n/config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = business.name;

const c = theme.colors;

/** Image de partage par langue, générée depuis la config et le contenu (aucun fichier à fournir). */
export default async function OpenGraphImage({ params }: { params: Promise<{ lang: Locale }> }) {
  const t = await getContent((await params).lang);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: 80, background: c.bg, color: c.ivory }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
          <div style={{ display: "flex", fontSize: 24, color: c.accent, letterSpacing: 6, textTransform: "uppercase" }}>{settings.isDemo ? t.footer.badge : t.tagline}</div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 96, lineHeight: 1, letterSpacing: -3 }}>{business.name}</div>
          <div style={{ display: "flex", marginTop: 28, height: 2, width: 420, backgroundImage: `repeating-linear-gradient(90deg, ${c.accent} 0 14px, transparent 14px 24px)` }} />
          <div style={{ display: "flex", marginTop: 28, fontSize: 40, color: c.textMuted }}>{t.tagline}</div>
        </div>
        <div style={{ width: 300, height: 300, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 150, border: `3px solid ${c.accent}` }}>
          <div style={{ width: 250, height: 250, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 125, border: `2px dashed ${c.accent}`, fontSize: 110, color: c.ivory }}>AP</div>
        </div>
      </div>
    ),
    size,
  );
}
