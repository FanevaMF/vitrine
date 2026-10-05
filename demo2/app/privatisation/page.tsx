import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { PageIntro } from "@/components/sections/PageIntro";
import { TextSections } from "@/components/sections/TextSections";
import { TrustBadges } from "@/components/sections/TrustBadges";
import { buildMetadata } from "@/lib/seo";
import { business, ctas, pages, uiLabels } from "@/site.config";

const page = pages.privatisation;

export const metadata: Metadata = buildMetadata({ seo: page.seo, path: "/privatisation" });

export default function PrivatisationPage() {
  const mailto = `mailto:${business.email}?subject=${encodeURIComponent(page.emailSubject)}`;
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: "/" },
          { label: page.h1, href: "/privatisation" },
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
