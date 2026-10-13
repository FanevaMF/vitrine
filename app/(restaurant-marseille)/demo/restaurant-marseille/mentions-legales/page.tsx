import { SITE_BASE } from "@/sites/restaurant-marseille/base";
import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/restaurant-marseille/components/ui/Breadcrumb";
import { PageIntro } from "@/sites/restaurant-marseille/components/sections/PageIntro";
import { TextSections } from "@/sites/restaurant-marseille/components/sections/TextSections";
import { buildMetadata } from "@/sites/restaurant-marseille/lib/seo";
import { pages, uiLabels } from "@/sites/restaurant-marseille/site.config";

const page = pages.legal;

export const metadata: Metadata = buildMetadata({ seo: page.seo, path: `${SITE_BASE}/mentions-legales` });

export default function Page() {
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: page.h1, href: `${SITE_BASE}/mentions-legales` },
        ]}
      />
      <PageIntro title={page.h1} />
      <TextSections sections={page.sections} updated={page.updated} />
    </>
  );
}
