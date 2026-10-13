import { ImageResponse } from "next/og";
import { business, settings, theme } from "@/sites/paysagiste-lausanne/site.config";
import { getContent } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import type { Locale } from "@/sites/paysagiste-lausanne/i18n/config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = business.name;

/** Image de partage par langue, générée depuis la config et le contenu (aucun fichier à fournir). */
export default async function OpenGraphImage({ params }: { params: Promise<{ lang: Locale }> }) {
  const c = await getContent((await params).lang);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: theme.colors.brand, color: theme.colors.bg }}>
        <div style={{ display: "flex", color: theme.colors.accentOnDark, fontSize: 30, fontWeight: 600 }}>{settings.isDemo ? c.demoBanner.text.split(" — ")[0] : ""}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 1, letterSpacing: -3 }}>{business.name}</div>
          <div style={{ marginTop: 24, fontSize: 44, color: theme.colors.onDarkMuted }}>{c.tagline}</div>
        </div>
      </div>
    ),
    size,
  );
}
