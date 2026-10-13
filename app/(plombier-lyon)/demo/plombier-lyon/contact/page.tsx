import { SITE_BASE } from "@/sites/plombier-lyon/base";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumb } from "@/sites/plombier-lyon/components/ui/Breadcrumb";
import { Button } from "@/sites/plombier-lyon/components/ui/Button";
import { Card } from "@/sites/plombier-lyon/components/ui/Card";
import { JsonLd } from "@/core/components/JsonLd";
import { MediaFrame } from "@/sites/plombier-lyon/components/ui/MediaFrame";
import { Section } from "@/sites/plombier-lyon/components/ui/Section";
import { PageIntro } from "@/sites/plombier-lyon/components/sections/PageIntro";
import { QuoteForm } from "@/sites/plombier-lyon/components/features/QuoteForm";
import { formatAddressLines, formatPhone } from "@/sites/plombier-lyon/lib/format";
import { buildMetadata, localBusinessJsonLd } from "@/sites/plombier-lyon/lib/seo";
import { business, pages, serviceArea, settings, uiLabels } from "@/sites/plombier-lyon/site.config";

export const metadata: Metadata = buildMetadata({ seo: pages.contact.seo, path: `${SITE_BASE}/contact` });

export default function ContactPage() {
  const c = pages.contact;
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: c.h1, href: `${SITE_BASE}/contact` },
        ]}
      />
      <PageIntro title={c.h1} intro={c.intro} />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <div id={c.form.id}>
            <h2 id="quote-title" className="mb-8 text-h2 font-bold">
              {c.form.title}
            </h2>
            <QuoteForm
              form={c.form}
              labels={uiLabels.form}
              servedPostalCodes={serviceArea.communes.map((x) => x.postalCode)}
              headingId="quote-title"
            />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Card className="bg-accent-soft">
              <h2 className="text-h3 font-bold">{c.urgent.title}</h2>
              <p className="mt-2">{c.urgent.text}</p>
              <Button href={business.phoneHref} className="mt-4 w-full">
                {c.urgent.cta}
              </Button>
            </Card>

            <Card>
              <h2 className="text-h3 font-bold">{c.infoTitle}</h2>
              <address className="mt-4 space-y-1 not-italic">
                <p>
                  <a href={business.phoneHref} className="inline-flex min-h-11 items-center gap-3 font-semibold text-brand underline underline-offset-2">
                    <Phone aria-hidden="true" className="size-5 text-brand-600" strokeWidth={1.75} />
                    {formatPhone(business.phone, settings.country)}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${business.email}`} className="inline-flex min-h-11 items-center gap-3 text-brand underline underline-offset-2">
                    <Mail aria-hidden="true" className="size-5 text-brand-600" strokeWidth={1.75} />
                    {business.email}
                  </a>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-600" strokeWidth={1.75} />
                  <span>
                    {formatAddressLines(business.address, settings.country).map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </p>
              </address>
              <h3 className="mt-5 inline-flex items-center gap-2 font-bold text-brand">
                <Clock aria-hidden="true" className="size-5 text-brand-600" strokeWidth={1.75} />
                {c.hoursTitle}
              </h3>
              <ul className="mt-1 text-muted">
                {business.hours.map((h) => (
                  <li key={h.days}>
                    {h.days} : {h.hours}
                  </li>
                ))}
              </ul>
            </Card>

            <section aria-labelledby="contact-map">
              <h2 id="contact-map" className="mb-3 text-h3 font-bold">
                {c.mapTitle}
              </h2>
              <MediaFrame image={c.map} sizes="380px" className="aspect-[4/3] rounded-(--radius-card) border border-line shadow-soft" fallbackIcon={<MapPin strokeWidth={1.25} />} />
            </section>
          </aside>
        </div>
      </Section>
    </>
  );
}
