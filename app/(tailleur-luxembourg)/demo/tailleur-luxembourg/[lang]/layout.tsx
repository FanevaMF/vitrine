import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import "@/sites/tailleur-luxembourg/site.css";
import { bodyFont, headingFont } from "@/sites/tailleur-luxembourg/lib/fonts";
import { business, footerColumns, navigationKeys, phoneHref, settings, theme } from "@/sites/tailleur-luxembourg/site.config";
import { localeMeta, locales } from "@/sites/tailleur-luxembourg/i18n/config";
import { routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import { getContent, getLocale } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import { buildSwitchData } from "@/sites/tailleur-luxembourg/lib/languageSwitch";
import { formatAddressLines, formatPhone } from "@/sites/tailleur-luxembourg/lib/format";
import { ThreadCursor } from "@/sites/tailleur-luxembourg/components/ui/ThreadCursor";
import { fillTemplate, siteUrl } from "@/core/lib/utils";
import { DemoBanner } from "@/sites/tailleur-luxembourg/components/layout/DemoBanner";
import { SITE_SLUG } from "@/sites/tailleur-luxembourg/base";
import { ficheHref, platformHome } from "@/sites/registry";
import { Header } from "@/sites/tailleur-luxembourg/components/layout/Header";
import { Footer } from "@/sites/tailleur-luxembourg/components/layout/Footer";
import { LanguageSwitcher } from "@/sites/tailleur-luxembourg/components/layout/LanguageSwitcher";
import { MobileBar } from "@/sites/tailleur-luxembourg/components/layout/MobileBar";
import { Hours } from "@/sites/tailleur-luxembourg/components/sections/Hours";
import { MotionPause } from "@/sites/tailleur-luxembourg/components/ui/MotionPause";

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

export const viewport: Viewport = { themeColor: theme.colors.bg, viewportFit: "cover" };

const kebab = (k: string) => k.replace(/([a-z])([A-Z0-9])/g, "$1-$2").toLowerCase();
/** theme.colors -> variables CSS : accentHover -> --accent-hover, bgAlt -> --bg-alt… */
const themeVars = Object.fromEntries(Object.entries(theme.colors).map(([k, v]) => [`--${kebab(k)}`, v])) as CSSProperties;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await getLocale();
  const c = await getContent(lang);
  const switchData = await buildSwitchData();
  const link = (key: Parameters<typeof routePath>[1]) => ({ label: c.nav[key], href: routePath(lang, key) });

  const contactHref = routePath(lang, "contact");
  const action = { label: c.ctas.appointment, href: routePath(lang, "appointment") };
  const collection = { label: c.ctas.collectionShort, href: routePath(lang, "bespoke") };
  const menuLabels = { menu: c.ui.menu, open: c.ui.openMenu, close: c.ui.closeMenu, nav: c.ui.mainNav };
  const switcher = <LanguageSwitcher current={lang} label={c.ui.languageLabel} data={switchData} />;

  return (
    <html lang={localeMeta[lang].htmlLang} className={`${headingFont.variable} ${bodyFont.variable}`} style={themeVars}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only z-50 bg-accent p-3 font-semibold text-night focus:not-sr-only focus:absolute focus:left-2 focus:top-2">
          {c.ui.skipLink}
        </a>
        {settings.isDemo ? <DemoBanner back={{ href: platformHome.href, label: platformHome.label[lang] }} label={c.footer.badge} text={c.demoBanner.text} linkLabel={c.demoBanner.linkLabel} linkHref={ficheHref(SITE_SLUG)} /> : null}
        <Header
          homeHref={routePath(lang, "home")}
          name={business.name}
          sub={c.ui.logoSub}
          logoAria={c.ui.logoAria}
          navigation={navigationKeys.map(link)}
          navLabel={c.ui.mainNav}
          menuLabels={menuLabels}
          languageSwitcher={switcher}
          action={action}
          secondary={collection}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer
          name={business.name}
          sub={c.ui.logoSub}
          homeHref={routePath(lang, "home")}
          about={c.footer.about}
          badge={settings.isDemo ? c.footer.badge : undefined}
          columns={[
            { title: c.footer.columns.collection, links: footerColumns.collection.map(link) },
            { title: c.footer.columns.house, links: footerColumns.house.map(link) },
            { title: c.footer.columns.info, links: footerColumns.info.map(link) },
          ]}
          contact={{
            title: c.ui.contact.title,
            addressLines: formatAddressLines(business.address, settings.country),
            phoneLabel: c.ui.contact.phone,
            phoneText: business.phoneIsFictional ? business.phone : formatPhone(business.phone, settings.country),
            phoneHref: phoneHref(contactHref),
            email: business.email,
          }}
          hoursTitle={c.ui.contact.hours}
          hours={<Hours ui={c.ui} />}
          ids={fillTemplate(c.footer.ids, { rcs: business.rcs, vat: business.vat, permit: business.permit })}
          credits={c.footer.credits}
          bottom={`© ${new Date().getFullYear()} ${c.footer.bottom}`}
        />
        <MobileBar label={c.ui.mobileBar} action={{ label: c.ctas.appointmentShort, href: action.href }} secondary={collection} />
        <MotionPause labels={c.ui.motion} variant="floating" />
        <ThreadCursor />
      </body>
    </html>
  );
}
