import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageIntro } from "@/components/sections/PageIntro";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";
import { pages, services, uiLabels } from "@/site.config";

export const metadata: Metadata = buildMetadata({ seo: pages.services.seo, path: "/services" });

export default function ServicesPage() {
  const p = pages.services;
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: "/" },
          { label: p.h1, href: "/services" },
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
