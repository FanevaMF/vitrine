import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import "../globals.css";
import { bodyFont, headingFont } from "@/lib/fonts";
import { business, emergencyHref, footerColumns, navigationKeys, phoneHref, settings, theme } from "@/site.config";
import { localeMeta, locales } from "@/i18n/config";
import { routePath } from "@/i18n/routes";
import { getContent, getLocale } from "@/i18n/dictionary";
import { buildSwitchData } from "@/lib/languageSwitch";
import { formatAddressLines, formatPhone } from "@/lib/format";
import { fillTemplate, siteUrl } from "@/lib/utils";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { MobileBar } from "@/components/layout/MobileBar";
import { Hours } from "@/components/sections/Hours";
import { MotionPause } from "@/components/ui/MotionPause";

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
/** theme.colors -> variables CSS : accentHover -> --accent-hover, halo1 -> --halo-1… */
const themeVars = Object.fromEntries(Object.entries(theme.colors).map(([k, v]) => [`--${kebab(k)}`, v])) as CSSProperties;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await getLocale();
  const c = await getContent(lang);
  const switchData = await buildSwitchData();
  const link = (key: Parameters<typeof routePath>[1]) => ({ label: c.nav[key], href: routePath(lang, key) });

  const contactHref = routePath(lang, "contact");
  const action = { label: c.ctas.appointment, href: routePath(lang, "appointment") };
  const emergency = { label: c.ctas.emergency, href: routePath(lang, "emergency") };
  const menuLabels = { menu: c.ui.menu, open: c.ui.openMenu, close: c.ui.closeMenu, nav: c.ui.mainNav };
  const switcher = <LanguageSwitcher current={lang} label={c.ui.languageLabel} data={switchData} />;

  return (
    <html lang={localeMeta[lang].htmlLang} className={`${headingFont.variable} ${bodyFont.variable}`} style={themeVars}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only z-50 rounded-xl bg-surface p-3 font-bold text-brand focus:not-sr-only focus:absolute focus:left-2 focus:top-2">
          {c.ui.skipLink}
        </a>
        {settings.isDemo ? <DemoBanner label={c.footer.badge} text={c.demoBanner.text} linkLabel={c.demoBanner.linkLabel} linkHref={`mailto:${business.email}`} /> : null}
        <Header
          homeHref={routePath(lang, "home")}
          name={business.name}
          logoAria={c.ui.logoAria}
          navigation={navigationKeys.map(link)}
          navLabel={c.ui.mainNav}
          menuLabels={menuLabels}
          languageSwitcher={switcher}
          action={action}
          secondary={emergency}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer
          name={business.name}
          homeHref={routePath(lang, "home")}
          about={c.footer.about}
          badge={settings.isDemo ? c.footer.badge : undefined}
          columns={[
            { title: c.footer.columns.care, links: footerColumns.care.map(link) },
            { title: c.footer.columns.practice, links: footerColumns.practice.map(link) },
            { title: c.footer.columns.info, links: footerColumns.info.map(link) },
          ]}
          contact={{
            title: c.ui.contact.title,
            addressLines: formatAddressLines(business.address, settings.country),
            phoneLabel: c.ui.contact.phone,
            phoneText: formatPhone(business.phone, settings.country),
            phoneHref: phoneHref(contactHref),
            email: business.email,
          }}
          hoursTitle={c.ui.contact.hours}
          hours={<Hours ui={c.ui} />}
          garde={{ label: c.ui.garde.label, phone: formatPhone(business.emergencyPhone, settings.country), href: emergencyHref }}
          ids={fillTemplate(c.footer.ids, { bce: business.bce, vat: business.vat, inami: business.inami })}
          credits={c.footer.credits}
          bottom={`© ${new Date().getFullYear()} ${c.footer.bottom}`}
        />
        <MobileBar label={c.ui.mobileBar} action={{ label: c.ctas.appointmentShort, href: action.href }} secondary={{ label: c.ctas.emergencyShort, href: emergency.href }} />
        <MotionPause labels={c.ui.motion} variant="floating" />
      </body>
    </html>
  );
}
