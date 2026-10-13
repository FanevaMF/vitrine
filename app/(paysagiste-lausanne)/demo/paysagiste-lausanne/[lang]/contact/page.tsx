import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/paysagiste-lausanne/components/ui/Breadcrumb";
import { Section } from "@/sites/paysagiste-lausanne/components/ui/Section";
import { PageIntro } from "@/sites/paysagiste-lausanne/components/sections/PageIntro";
import { getContent, getLocale } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import { business, settings } from "@/sites/paysagiste-lausanne/site.config";
import { formatAddressLines, formatPhone } from "@/sites/paysagiste-lausanne/lib/format";
import { buildMetadata } from "@/sites/paysagiste-lausanne/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).contact.seo, lang, paths: pathsInAllLocales("contact") });
}

export default async function ContactPage() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const crumbs = [
    { label: c.nav.home, href: routePath(lang, "home") },
    { label: c.contact.h1, href: routePath(lang, "contact") },
  ];
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={crumbs} />
      <PageIntro title={c.contact.h1} intro={c.contact.intro} />
      <Section>
        <address className="grid max-w-3xl gap-8 not-italic sm:grid-cols-2">
          <div>
            <h2 className="eyebrow text-brand">{c.ui.contact.address}</h2>
            <p className="mt-3">
              {formatAddressLines(business.address, settings.country).map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
          <div>
            <h2 className="eyebrow text-brand">{c.ui.contact.email}</h2>
            <p className="mt-3">
              <a className="underline underline-offset-2" href={`mailto:${business.email}`}>
                {business.email}
              </a>
            </p>
          </div>
          <div id="telephone" className="scroll-mt-28 sm:col-span-2">
            <h2 className="eyebrow text-brand">{c.ui.contact.phone}</h2>
            <p className="mt-3 text-lg">{formatPhone(business.phone, settings.country)}</p>
            {business.phoneIsFictional ? (
              <p className="mt-2 max-w-xl rounded-(--radius-soft) bg-alt p-4 text-muted">
                <strong className="text-brand">{c.ui.fictionalPhone.title}.</strong> {c.ui.fictionalPhone.text}
              </p>
            ) : null}
          </div>
        </address>
      </Section>
    </>
  );
}
