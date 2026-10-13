import { SITE_BASE } from "@/sites/restaurant-marseille/base";
import type { Metadata } from "next";
import { Clock, Info } from "lucide-react";
import { ReservationForm } from "@/sites/restaurant-marseille/components/features/ReservationForm";
import { Breadcrumb } from "@/sites/restaurant-marseille/components/ui/Breadcrumb";
import { Button } from "@/sites/restaurant-marseille/components/ui/Button";
import { Card } from "@/sites/restaurant-marseille/components/ui/Card";
import { JsonLd } from "@/core/components/JsonLd";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import { PageIntro } from "@/sites/restaurant-marseille/components/sections/PageIntro";
import { formatIsoDate } from "@/sites/restaurant-marseille/lib/format";
import { openingHours } from "@/sites/restaurant-marseille/lib/hours";
import { buildMetadata, localBusinessJsonLd } from "@/sites/restaurant-marseille/lib/seo";
import { booking, business, ctas, hoursLabels, pages, settings, uiLabels } from "@/sites/restaurant-marseille/site.config";

const page = pages.reservation;

export const metadata: Metadata = buildMetadata({ seo: page.seo, path: `${SITE_BASE}/reserver` });

export default function ReservationPage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: page.h1, href: `${SITE_BASE}/reserver` },
        ]}
      />
      <PageIntro title={page.h1} intro={page.intro} />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <div id={page.form.id}>
            <h2 id="reservation-title" className="mb-8 text-h2 font-display">
              {page.form.title}
            </h2>
            <ReservationForm
              form={page.form}
              labels={uiLabels.form}
              rules={booking}
              country={settings.country}
              locale={settings.locale}
              headingId="reservation-title"
            />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Card boxed>
              <h2 className="inline-flex items-center gap-2 text-h3 font-display">
                <Clock aria-hidden="true" className="size-6 text-brand-600" strokeWidth={1.75} />
                {page.hoursTitle}
              </h2>
              <dl className="mt-4 space-y-2">
                {openingHours().map((h) => (
                  <div key={h.days}>
                    <dt className="font-semibold text-brand">{h.days}</dt>
                    <dd className="text-muted">{h.hours}</dd>
                  </div>
                ))}
              </dl>
              {booking.closures.length > 0 ? (
                <>
                  <h3 className="mt-5 font-display text-brand">{hoursLabels.closuresTitle}</h3>
                  <ul className="mt-1 text-sm text-muted">
                    {booking.closures.map((c) => (
                      <li key={c.from}>
                        {c.label} : {formatIsoDate(c.from, settings.locale)} – {formatIsoDate(c.to, settings.locale)}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </Card>

            <Card boxed className="bg-accent-soft">
              <h2 className="inline-flex items-center gap-2 text-h3 font-display">
                <Info aria-hidden="true" className="size-6 text-brand-600" strokeWidth={1.75} />
                {page.asideTitle}
              </h2>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {page.asideItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Button href={business.phoneHref} className="mt-5 w-full">
                {ctas.callLong}
              </Button>
            </Card>
          </aside>
        </div>
      </Section>
    </>
  );
}
