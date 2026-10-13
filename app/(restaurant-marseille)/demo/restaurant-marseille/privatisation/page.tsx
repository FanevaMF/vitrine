import { SITE_BASE } from "@/sites/restaurant-marseille/base";
import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/restaurant-marseille/components/ui/Breadcrumb";
import { Button } from "@/sites/restaurant-marseille/components/ui/Button";
import { Card } from "@/sites/restaurant-marseille/components/ui/Card";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import { PageIntro } from "@/sites/restaurant-marseille/components/sections/PageIntro";
import { TextSections } from "@/sites/restaurant-marseille/components/sections/TextSections";
import { TrustBadges } from "@/sites/restaurant-marseille/components/sections/TrustBadges";
import { buildMetadata } from "@/sites/restaurant-marseille/lib/seo";
import { business, ctas, pages, uiLabels } from "@/sites/restaurant-marseille/site.config";

const page = pages.privatisation;

export const metadata: Metadata = buildMetadata({ seo: page.seo, path: `${SITE_BASE}/privatisation` });

export default function PrivatisationPage() {
  const mailto = `mailto:${business.email}?subject=${encodeURIComponent(page.emailSubject)}`;
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: page.h1, href: `${SITE_BASE}/privatisation` },
        ]}
      />
      <PageIntro title={page.h1} intro={page.intro} />
      <TrustBadges items={page.highlights} />
      <TextSections sections={page.sections} />
      <Section tone="light" labelledBy="privatisation-contact" className="!pt-0 md:!pt-0 lg:!pt-0 bg-page">
        <Card boxed className="max-w-3xl">
          <h2 id="privatisation-contact" className="text-h2 font-display">
            {page.contactTitle}
          </h2>
          <p className="mt-3 text-muted">{page.contactText}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href={business.phoneHref}>{ctas.callLong}</Button>
            <Button href={mailto} variant="secondary">
              {page.emailLabel}
            </Button>
          </div>
        </Card>
      </Section>
    </>
  );
}
