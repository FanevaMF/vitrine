import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import "@/sites/agence/site.css";
import { agency } from "@/sites/registry";
import { brand, theme } from "@/sites/agence/site.config";
import { home, ui } from "@/sites/agence/content";
import { siteUrl } from "@/sites/agence/url";
import { Header } from "@/sites/agence/components/Header";
import { Footer } from "@/sites/agence/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: home.seo.title,
  description: home.seo.description,
  applicationName: brand.name,
  robots: agency.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: theme.colors.bg, viewportFit: "cover" };

const kebab = (k: string) => k.replace(/([a-z])([A-Z0-9])/g, "$1-$2").toLowerCase();
/** theme.colors -> variables CSS : bgAlt -> --bg-alt, ink2 -> --ink-2… */
const themeVars = Object.fromEntries(Object.entries(theme.colors).map(([k, v]) => [`--${kebab(k)}`, v])) as CSSProperties;

/** Layout racine du site de l'offre : ses propres styles et polices, indépendants de ceux des démos. */
export default function AgencyLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" style={themeVars}>
      <body className="flex min-h-screen flex-col">
        <a href="#contenu" className="sr-only z-50 rounded-xl bg-surface p-3 font-semibold focus:not-sr-only focus:absolute focus:left-2 focus:top-2">
          {ui.skipLink}
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
