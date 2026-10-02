import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageIntro } from "@/components/sections/PageIntro";
import { TextSections } from "@/components/sections/TextSections";
import { buildMetadata } from "@/lib/seo";
import { pages, uiLabels } from "@/site.config";

const page = pages.legal;

export const metadata: Metadata = buildMetadata({ seo: page.seo, path: "/mentions-legales" });

export default function Page() {
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: "/" },
          { label: page.h1, href: "/mentions-legales" },
        ]}
      />
      <PageIntro title={page.h1} />
      <TextSections sections={page.sections} updated={page.updated} />
    </>
  );
}
