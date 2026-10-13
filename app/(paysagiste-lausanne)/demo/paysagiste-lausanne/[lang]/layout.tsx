import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import "@/sites/paysagiste-lausanne/site.css";
import { bodyFont, headingFont } from "@/sites/paysagiste-lausanne/lib/fonts";
import { business, footerColumns, navigationKeys, phoneHref, settings, theme } from "@/sites/paysagiste-lausanne/site.config";
import { localeMeta, locales } from "@/sites/paysagiste-lausanne/i18n/config";
import { routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import { getContent, getLocale } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import { buildSwitchData } from "@/sites/paysagiste-lausanne/lib/languageSwitch";
import { formatAddressLines, formatPhone } from "@/sites/paysagiste-lausanne/lib/format";
import { siteUrl } from "@/core/lib/utils";
import { DemoBanner } from "@/sites/paysagiste-lausanne/components/layout/DemoBanner";
import { SITE_SLUG } from "@/sites/paysagiste-lausanne/base";
import { ficheHref, platformHome } from "@/sites/registry";
import { Header } from "@/sites/paysagiste-lausanne/components/layout/Header";
import { Footer } from "@/sites/paysagiste-lausanne/components/layout/Footer";
import { LanguageSwitcher } from "@/sites/paysagiste-lausanne/components/layout/LanguageSwitcher";
import { MobileCallBar } from "@/sites/paysagiste-lausanne/components/layout/MobileCallBar";

/** Une page statique par langue ; toute autre valeur de [lang] renvoie une 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const c = await getContent(lang);
  return {
    metadataBase: new URL(siteUrl()),
    title: c.home.seo.title,
    description: c.home.seo.description,
    applicationName: business.name,
    robots: settings.indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: theme.colors.brand, viewportFit: "cover" };

const kebab = (k: string) => k.replace(/([a-z])([A-Z0-9])/g, "$1-$2").toLowerCase();
/** theme.colors -> variables CSS : brand600 -> --brand-600, accentOnDark -> --accent-on-dark… */
const st = theme.style;
const themeVars = {
  ...Object.fromEntries(Object.entries(theme.colors).map(([k, v]) => [`--${kebab(k)}`, v])),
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

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await getLocale();
  const c = await getContent(lang);
  const switchData = await buildSwitchData();
  const link = (key: Parameters<typeof routePath>[1]) => ({ label: c.nav[key], href: routePath(lang, key) });

  const call = phoneHref(routePath(lang, "contact"));
  const phoneText = formatPhone(business.phone, settings.country);
  const action = { label: c.ctas.quote, href: routePath(lang, "quote") };
  const menuLabels = { menu: c.ui.menu, open: c.ui.openMenu, close: c.ui.closeMenu, nav: c.ui.mainNav };

  return (
    <html
      lang={localeMeta[lang].htmlLang}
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
          {c.ui.skipLink}
        </a>
        {settings.isDemo ? <DemoBanner back={{ href: platformHome.href, label: platformHome.label[lang] }} text={c.demoBanner.text} linkLabel={c.demoBanner.linkLabel} linkHref={ficheHref(SITE_SLUG)} /> : null}
        <Header
          homeHref={routePath(lang, "home")}
          languageSwitcher={<LanguageSwitcher current={lang} label={c.ui.languageLabel} data={switchData} />}
          name={business.name}
          logoAria={c.ui.logoAria}
          navigation={navigationKeys.map(link)}
          navLabel={c.ui.mainNav}
          menuLabels={menuLabels}
          phoneLabel={phoneText}
          phoneHref={call}
          callShort={c.ctas.call}
          action={action}
          layout={st.header}
          shrinkAfter={HEADER_SHRINK_AFTER}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer
          name={business.name}
          about={c.footer.about}
          columns={[
            { title: c.footer.columns.studio, links: footerColumns.studio.map(link) },
            { title: c.footer.columns.info, links: footerColumns.info.map(link) },
          ]}
          contact={{
            title: c.ui.contact.title,
            phoneLabel: c.ui.contact.phone,
            phoneText,
            phoneHref: call,
            emailLabel: c.ui.contact.email,
            email: business.email,
            addressLabel: c.ui.contact.address,
            addressLines: formatAddressLines(business.address, settings.country),
          }}
          extra={c.footer.zone}
          badge={settings.isDemo ? c.footer.badge : undefined}
          bottom={`© ${new Date().getFullYear()} ${c.footer.bottom}`}
          layout={st.footer}
          linksTitle={c.footer.linksTitle}
        />
        <MobileCallBar label={c.ui.mobileBar} call={{ label: c.ctas.call, href: call }} action={action} emphasis="action" />
      </body>
    </html>
  );
}
