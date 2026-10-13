import { SITE_BASE } from "@/sites/plombier-lyon/base";
import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/plombier-lyon/components/ui/Breadcrumb";
import { PageIntro } from "@/sites/plombier-lyon/components/sections/PageIntro";
import { TextSections } from "@/sites/plombier-lyon/components/sections/TextSections";
import { buildMetadata } from "@/sites/plombier-lyon/lib/seo";
import { pages, uiLabels } from "@/sites/plombier-lyon/site.config";

const page = pages.privacy;

export const metadata: Metadata = buildMetadata({ seo: page.seo, path: `${SITE_BASE}/confidentialite` });

export default function Page() {
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: page.h1, href: `${SITE_BASE}/confidentialite` },
        ]}
      />
      <PageIntro title={page.h1} />
      <TextSections sections={page.sections} updated={page.updated} />
    </>
  );
}
