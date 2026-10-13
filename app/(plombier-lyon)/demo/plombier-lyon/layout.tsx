import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import "@/sites/plombier-lyon/site.css";
import { bodyFont, headingFont } from "@/sites/plombier-lyon/lib/fonts";
import { business, ctas, demoBanner, footer, mobileBar, navigation, pages, serviceArea, settings, theme, uiLabels } from "@/sites/plombier-lyon/site.config";
import { formatAddressLines, formatPhone } from "@/sites/plombier-lyon/lib/format";
import { siteUrl } from "@/core/lib/utils";
import { DemoBanner } from "@/sites/plombier-lyon/components/layout/DemoBanner";
import { platformHome } from "@/sites/registry";
import { Header } from "@/sites/plombier-lyon/components/layout/Header";
import { Footer } from "@/sites/plombier-lyon/components/layout/Footer";
import { MobileCallBar } from "@/sites/plombier-lyon/components/layout/MobileCallBar";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: pages.home.seo.title,
  description: pages.home.seo.description,
  applicationName: business.name,
  robots: settings.indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: theme.colors.brand, viewportFit: "cover" };

const kebab = (k: string) => k.replace(/([a-z])([A-Z0-9])/g, "$1-$2").toLowerCase();
/** theme.colors -> variables CSS : brand600 -> --brand-600, accentOnDark -> --accent-on-dark… */
const themeVars = Object.fromEntries(Object.entries(theme.colors).map(([k, v]) => [`--${kebab(k)}`, v])) as CSSProperties;

/** Défilement (px) à partir duquel l'en-tête rétrécit. */
const HEADER_SHRINK_AFTER = 40;

export default function RootLayout({ children }: { children: ReactNode }) {
  const menuLabels = { menu: uiLabels.menu, open: uiLabels.openMenu, close: uiLabels.closeMenu, nav: uiLabels.mainNav };
  const quote = { label: ctas.quote, href: ctas.quoteHref };

  return (
    <html lang={settings.locale} className={`${headingFont.variable} ${bodyFont.variable}`} style={themeVars}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only z-50 rounded-xl bg-surface p-3 font-semibold text-brand focus:not-sr-only focus:absolute focus:left-2 focus:top-2">
          {uiLabels.skipLink}
        </a>
        {settings.isDemo ? <DemoBanner back={{ href: platformHome.href, label: platformHome.label["fr"] }} {...demoBanner} /> : null}
        <Header
          name={business.name}
          logoAria={uiLabels.logoAria}
          navigation={navigation}
          navLabel={uiLabels.mainNav}
          menuLabels={menuLabels}
          phoneLabel={formatPhone(business.phone, settings.country)}
          phoneHref={business.phoneHref}
          callShort={ctas.call}
          quote={quote}
          shrinkAfter={HEADER_SHRINK_AFTER}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer
          name={business.name}
          about={footer.about}
          columns={footer.columns}
          contact={{
            title: uiLabels.contact.title,
            phoneLabel: uiLabels.contact.phone,
            phoneText: formatPhone(business.phone, settings.country),
            phoneHref: business.phoneHref,
            emailLabel: uiLabels.contact.email,
            email: business.email,
            addressLabel: uiLabels.contact.address,
            addressLines: formatAddressLines(business.address, settings.country),
          }}
          hoursTitle={pages.contact.hoursTitle}
          hours={business.hours}
          areaTitle={serviceArea.title}
          areaSummary={serviceArea.note}
          insurance={business.insurance.type}
          bottom={footer.bottom}
        />
        <MobileCallBar label={uiLabels.mobileBar} call={mobileBar.call} quote={mobileBar.quote} />
      </body>
    </html>
  );
}
