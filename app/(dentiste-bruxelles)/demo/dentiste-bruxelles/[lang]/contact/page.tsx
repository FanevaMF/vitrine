import type { Metadata } from "next";
import { Info } from "lucide-react";
import { Breadcrumb } from "@/sites/dentiste-bruxelles/components/ui/Breadcrumb";
import { Button } from "@/sites/dentiste-bruxelles/components/ui/Button";
import { Photo } from "@/sites/dentiste-bruxelles/components/ui/Photo";
import { Reveal } from "@/sites/dentiste-bruxelles/components/ui/Reveal";
import { Section } from "@/sites/dentiste-bruxelles/components/ui/Section";
import { Hours } from "@/sites/dentiste-bruxelles/components/sections/Hours";
import { PageIntro } from "@/sites/dentiste-bruxelles/components/sections/PageIntro";
import { business, emergencyHref, images, settings } from "@/sites/dentiste-bruxelles/site.config";
import { getContent, getLocale } from "@/sites/dentiste-bruxelles/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/dentiste-bruxelles/i18n/routes";
import { formatAddressLines, formatPhone } from "@/sites/dentiste-bruxelles/lib/format";
import { buildMetadata } from "@/sites/dentiste-bruxelles/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).contact.seo, lang, paths: pathsInAllLocales("contact") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.contact;
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.contact, href: routePath(lang, "contact") }]} />
      <PageIntro title={p.h1} intro={p.intro} />
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            <div className="rounded-(--radius-l) bg-surface p-8 shadow-soft">
              <h2 className="text-h3">{business.name}</h2>
              <address className="mt-3 not-italic text-muted">
                {formatAddressLines(business.address, settings.country).map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <a href={`mailto:${business.email}`} className="inline-flex min-h-11 items-center text-accent underline-offset-4 hover:underline">
                  {business.email}
                </a>
              </address>
              <div id="telephone" className="mt-4 scroll-mt-28 rounded-(--radius-m) bg-accent-soft p-5">
                <p className="text-sm text-muted">{c.ui.contact.phone}</p>
                <p className="font-display text-xl font-semibold">{formatPhone(business.phone, settings.country)}</p>
                {business.phoneIsFictional ? (
                  <p className="mt-2 flex items-start gap-2 text-sm text-brand">
                    <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>
                      <b>{c.ui.fictionalPhone.title}.</b> {c.ui.fictionalPhone.text}
                    </span>
                  </p>
                ) : null}
              </div>
              <div className="mt-6">
                <Button href={routePath(lang, "appointment")}>{c.ctas.appointment}</Button>
              </div>
            </div>
            <div className="rounded-(--radius-l) bg-surface p-8 shadow-soft">
              <h2 className="text-h3">{c.ui.contact.hours}</h2>
              <Hours ui={c.ui} className="mt-3" />
              <p className="mt-2 text-sm text-muted">{c.ui.hours.note}</p>
              <p className="mt-5 text-sm text-muted">{c.ui.garde.label}</p>
              <a href={emergencyHref} className="inline-flex min-h-11 items-center font-display text-2xl font-semibold underline-offset-4 hover:underline">
                {formatPhone(business.emergencyPhone, settings.country)}
              </a>
              <p className="text-xs text-muted">{c.ui.garde.source}</p>
            </div>
          </div>
          <div className="space-y-6">
            <Reveal variant="img" className="relative aspect-3/2 overflow-hidden rounded-(--radius-xl) bg-alt">
              <span className="reveal-img-inner absolute inset-0">
                <Photo src={images.street} alt={p.imageAlt} sizes="(min-width: 1024px) 640px, 100vw" />
              </span>
            </Reveal>
            <p className="-mt-3 text-xs text-muted">{p.imageCredit}</p>
            <div className="rounded-(--radius-l) bg-surface p-8 shadow-soft">
              <h2 className="text-h3">{p.accessTitle}</h2>
              <dl className="mt-4 space-y-3">
                {p.access.map((a) => (
                  <div key={a.label}>
                    <dt className="font-bold">{a.label}</dt>
                    <dd className="m-0 text-muted">{a.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
