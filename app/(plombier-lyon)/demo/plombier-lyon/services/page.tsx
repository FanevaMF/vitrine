import { SITE_BASE } from "@/sites/plombier-lyon/base";
import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/plombier-lyon/components/ui/Breadcrumb";
import { PageIntro } from "@/sites/plombier-lyon/components/sections/PageIntro";
import { ServicesGrid } from "@/sites/plombier-lyon/components/sections/ServicesGrid";
import { Container } from "@/core/components/Container";
import { buildMetadata } from "@/sites/plombier-lyon/lib/seo";
import { pages, services, uiLabels } from "@/sites/plombier-lyon/site.config";

export const metadata: Metadata = buildMetadata({ seo: pages.services.seo, path: `${SITE_BASE}/services` });

export default function ServicesPage() {
  const p = pages.services;
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: p.h1, href: `${SITE_BASE}/services` },
        ]}
      />
      <PageIntro title={p.h1} intro={p.intro} />
      <ServicesGrid
        id="services-list"
        services={services}
        priceLabel={p.priceLabel}
        delayLabel={p.delayLabel}
        linkLabel={p.linkLabel}
      />
      <Container className="pb-16 md:pb-24">
        <p className="max-w-3xl rounded-2xl bg-accent-soft p-5 text-sm text-brand">{p.note}</p>
      </Container>
    </>
  );
}
