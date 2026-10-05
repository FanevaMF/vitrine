import type { Metadata } from "next";
import { Accessibility, Bus, Car, CreditCard, Footprints, MapPin } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Card } from "@/components/ui/Card";
import { IconPill } from "@/components/ui/IconPill";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageIntro } from "@/components/sections/PageIntro";
import { PracticalInfo } from "@/components/sections/PracticalInfo";
import { formatAddressLines, formatPhone } from "@/lib/format";
import { openingHours } from "@/lib/hours";
import { buildMetadata, localBusinessJsonLd } from "@/lib/seo";
import { business, ctas, pages, settings, uiLabels } from "@/site.config";

const page = pages.practical;

export const metadata: Metadata = buildMetadata({ seo: page.seo, path: "/infos-pratiques" });

/** Icônes des modes d'accès, dans l'ordre de `pages.practical.access`. */
const accessIcons = [Footprints, Bus, Car, Accessibility];

export default function PracticalPage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: "/" },
          { label: page.h1, href: "/infos-pratiques" },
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
