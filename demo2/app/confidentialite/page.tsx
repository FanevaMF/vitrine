import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageIntro } from "@/components/sections/PageIntro";
import { TextSections } from "@/components/sections/TextSections";
import { buildMetadata } from "@/lib/seo";
import { pages, uiLabels } from "@/site.config";

const page = pages.privacy;

export const metadata: Metadata = buildMetadata({ seo: page.seo, path: "/confidentialite" });

export default function Page() {
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: "/" },
          { label: page.h1, href: "/confidentialite" },
        ]}
      />
      <PageIntro title={page.h1} />
      <TextSections sections={page.sections} updated={page.updated} />
    </>
  );
}
