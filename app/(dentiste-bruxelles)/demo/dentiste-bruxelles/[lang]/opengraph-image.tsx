import { ImageResponse } from "next/og";
import { business, settings, theme } from "@/sites/dentiste-bruxelles/site.config";
import { getContent } from "@/sites/dentiste-bruxelles/i18n/dictionary";
import type { Locale } from "@/sites/dentiste-bruxelles/i18n/config";
import { orbGradient } from "@/sites/dentiste-bruxelles/lib/brand";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = business.name;

const c = theme.colors;

/** Image de partage par langue, générée depuis la config et le contenu (aucun fichier à fournir). */
export default async function OpenGraphImage({ params }: { params: Promise<{ lang: Locale }> }) {
  const t = await getContent((await params).lang);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: 80, background: c.bg, color: c.brand }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ display: "flex", fontSize: 28, color: c.accent, fontWeight: 700 }}>{settings.isDemo ? t.footer.badge : t.tagline}</div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 120, fontWeight: 600, letterSpacing: -5, lineHeight: 1 }}>{business.name.toLocaleLowerCase("fr")}</div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 44, color: c.textMuted }}>{t.tagline}</div>
        </div>
        <div style={{ width: 360, height: 360, borderRadius: 180, backgroundImage: orbGradient }} />
      </div>
    ),
    size,
  );
}
