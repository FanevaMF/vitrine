import type { Metadata } from "next";
import { Info } from "lucide-react";
import { Breadcrumb } from "@/sites/tailleur-luxembourg/components/ui/Breadcrumb";
import { Button } from "@/sites/tailleur-luxembourg/components/ui/Button";
import { Photo } from "@/sites/tailleur-luxembourg/components/ui/Photo";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";
import { Section } from "@/sites/tailleur-luxembourg/components/ui/Section";
import { Hours } from "@/sites/tailleur-luxembourg/components/sections/Hours";
import { PageIntro } from "@/sites/tailleur-luxembourg/components/sections/PageIntro";
import { business, images, settings } from "@/sites/tailleur-luxembourg/site.config";
import { getContent, getLocale } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import { formatAddressLines, formatPhone } from "@/sites/tailleur-luxembourg/lib/format";
import { buildMetadata } from "@/sites/tailleur-luxembourg/lib/seo";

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
      <PageIntro kicker={c.tagline} title={p.h1} intro={p.intro} />
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            <div className="bg-alt p-8">
              <h2 className="text-h3">{business.name}</h2>
              <address className="mt-3 not-italic text-muted">
                {formatAddressLines(business.address, settings.country).map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
                <a href={`mailto:${business.email}`} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
                  {business.email}
                </a>
              </address>
              <div id="telephone" className="mt-4 scroll-mt-28 border border-accent/35 p-5">
                <p className="text-sm text-muted">{c.ui.contact.phone}</p>
                <p className="font-display text-xl">{business.phoneIsFictional ? business.phone : formatPhone(business.phone, settings.country)}</p>
                {business.phoneIsFictional ? (
                  <p className="mt-2 flex items-start gap-2 text-sm text-muted">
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
            <div className="bg-alt p-8">
              <h2 className="text-h3">{c.ui.contact.hours}</h2>
              <Hours ui={c.ui} className="mt-3" />
              <p className="mt-2 text-sm text-muted">{c.ui.hours.note}</p>
            </div>
          </div>
          <div className="space-y-6">
            <Reveal variant="img" className="relative aspect-3/2 overflow-hidden bg-alt">
              <span className="reveal-img-inner absolute inset-0">
                <Photo src={images.forms} alt={p.imageAlt} sizes="(min-width: 1024px) 640px, 100vw" />
              </span>
            </Reveal>
            <div className="bg-alt p-8">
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
