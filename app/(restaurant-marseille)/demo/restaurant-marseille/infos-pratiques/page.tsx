import { SITE_BASE } from "@/sites/restaurant-marseille/base";
import type { Metadata } from "next";
import { Accessibility, Bus, Car, CreditCard, Footprints, MapPin } from "lucide-react";
import { Breadcrumb } from "@/sites/restaurant-marseille/components/ui/Breadcrumb";
import { Card } from "@/sites/restaurant-marseille/components/ui/Card";
import { IconPill } from "@/sites/restaurant-marseille/components/ui/IconPill";
import { JsonLd } from "@/core/components/JsonLd";
import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import { SectionTitle } from "@/sites/restaurant-marseille/components/ui/SectionTitle";
import { FinalCta } from "@/sites/restaurant-marseille/components/sections/FinalCta";
import { PageIntro } from "@/sites/restaurant-marseille/components/sections/PageIntro";
import { PracticalInfo } from "@/sites/restaurant-marseille/components/sections/PracticalInfo";
import { formatAddressLines, formatPhone } from "@/sites/restaurant-marseille/lib/format";
import { openingHours } from "@/sites/restaurant-marseille/lib/hours";
import { buildMetadata, localBusinessJsonLd } from "@/sites/restaurant-marseille/lib/seo";
import { business, ctas, pages, settings, uiLabels } from "@/sites/restaurant-marseille/site.config";

const page = pages.practical;

export const metadata: Metadata = buildMetadata({ seo: page.seo, path: `${SITE_BASE}/infos-pratiques` });

/** Icônes des modes d'accès, dans l'ordre de `pages.practical.access`. */
const accessIcons = [Footprints, Bus, Car, Accessibility];

export default function PracticalPage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: page.h1, href: `${SITE_BASE}/infos-pratiques` },
        ]}
      />
      <PageIntro title={page.h1} intro={page.intro} />

      <PracticalInfo
        id="practical-hours"
        title={page.hoursTitle}
        hoursTitle={page.hoursTitle}
        hours={openingHours()}
        addressTitle={page.addressTitle}
        addressLines={formatAddressLines(business.address, settings.country)}
        phone={{ text: formatPhone(business.phone, settings.country), href: business.phoneHref, label: uiLabels.contact.phone }}
      />

      <Section labelledBy="practical-access">
        <SectionTitle id="practical-access" title={page.accessTitle} />
        <ul className="grid gap-5 sm:grid-cols-2">
          {page.access.map((a, i) => (
            <Reveal as="li" key={a.title} index={i}>
              <Card className="flex h-full gap-4">
                <IconPill icon={accessIcons[i] ?? MapPin} />
                <div>
                  <h3 className="text-h3 font-display">{a.title}</h3>
                  <p className="mt-1 text-muted">{a.text}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </ul>
        <Card className="mt-5 flex gap-4">
          <IconPill icon={CreditCard} />
          <div>
            <h3 className="text-h3 font-display">{page.paymentTitle}</h3>
            <p className="mt-1 text-muted">{page.payment}</p>
          </div>
        </Card>
        {settings.isDemo ? <p className="mt-6 text-sm text-muted">{page.note}</p> : null}
      </Section>

      <FinalCta
        id="practical-cta"
        title={pages.home.finalCta.title}
        text={pages.home.finalCta.text}
        primaryCta={{ label: ctas.primaryLong, href: ctas.primaryHref }}
        secondaryCta={{ label: ctas.callLong, href: business.phoneHref }}
      />
    </>
  );
}
