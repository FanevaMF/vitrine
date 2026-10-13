import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import "@/sites/restaurant-marseille/site.css";
import { bodyFont, headingFont } from "@/sites/restaurant-marseille/lib/fonts";
import { business, ctas, demoBanner, footer, mobileBar, navigation, pages, settings, theme, uiLabels } from "@/sites/restaurant-marseille/site.config";
import { openingHours } from "@/sites/restaurant-marseille/lib/hours";
import { formatAddressLines, formatPhone } from "@/sites/restaurant-marseille/lib/format";
import { siteUrl } from "@/core/lib/utils";
import { DemoBanner } from "@/sites/restaurant-marseille/components/layout/DemoBanner";
import { platformHome } from "@/sites/registry";
import { Header } from "@/sites/restaurant-marseille/components/layout/Header";
import { Footer } from "@/sites/restaurant-marseille/components/layout/Footer";
import { MobileCallBar } from "@/sites/restaurant-marseille/components/layout/MobileCallBar";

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
const st = theme.style;
const themeVars = {
  ...Object.fromEntries(Object.entries(theme.colors).map(([k, v]) => [`--${kebab(k)}`, v])),
  // Style d'ensemble (theme.style) : angles, titres, libellés, boutons.
  "--radius-card": st.radius.card,
  "--radius-control": st.radius.control,
  "--radius-media": st.radius.media,
  "--radius-pill": st.radius.pill,
  "--radius-soft": st.radius.soft,
  "--heading-weight": st.heading.weight,
  "--heading-transform": st.heading.transform,
  "--heading-tracking": st.heading.tracking,
  "--eyebrow-transform": st.eyebrow.transform,
  "--eyebrow-tracking": st.eyebrow.tracking,
  "--button-transform": st.button.transform,
  "--button-tracking": st.button.tracking,
  "--button-weight": st.button.weight,
} as CSSProperties;

/** Défilement (px) à partir duquel l'en-tête rétrécit. */
const HEADER_SHRINK_AFTER = 40;

export default function RootLayout({ children }: { children: ReactNode }) {
  const menuLabels = { menu: uiLabels.menu, open: uiLabels.openMenu, close: uiLabels.closeMenu, nav: uiLabels.mainNav };
  const action = { label: ctas.primary, href: ctas.primaryHref };

  return (
    <html
      lang={settings.locale}
      className={`${headingFont.variable} ${bodyFont.variable}`}
      style={themeVars}
      data-shadows={st.shadows}
      data-decor={st.decor}
      data-logo={st.logoMark ? "mark" : "wordmark"}
      data-cards={st.cards}
      data-intro={st.pageIntro}
      data-motion={st.motion}
    >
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
          action={action}
          layout={st.header}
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
          hoursTitle={pages.practical.hoursTitle}
          hours={openingHours()}
          extra={footer.extra}
          badge={settings.isDemo ? footer.badge : undefined}
          bottom={footer.bottom}
          layout={st.footer}
          linksTitle={footer.linksTitle}
        />
        <MobileCallBar label={uiLabels.mobileBar} call={mobileBar.call} action={mobileBar.action} emphasis={mobileBar.emphasis} />
      </body>
    </html>
  );
}
