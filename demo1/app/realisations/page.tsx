import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { FinalCta } from "@/components/sections/FinalCta";
import { PageIntro } from "@/components/sections/PageIntro";
import { ProjectsList } from "@/components/sections/ProjectsList";
import { withMediaAvailability } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";
import { business, ctas, pages, projects, settings, uiLabels } from "@/site.config";

export const metadata: Metadata = buildMetadata({ seo: pages.projects.seo, path: "/realisations" });

export default function ProjectsPage() {
  const p = pages.projects;
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: "/" },
          { label: p.h1, href: "/realisations" },
        ]}
      />
      <PageIntro title={p.h1} intro={p.intro} />
      <ProjectsList
        id="projects-list"
        projects={withMediaAvailability(projects)}
        durationLabel={p.durationLabel}
        sliderLabels={uiLabels.projects}
        exampleBadge={settings.isDemo ? uiLabels.projects.exampleBadge : undefined}
        filter={{ allLabel: p.filterAll, groupLabel: uiLabels.projects.filterLabel, countLabel: uiLabels.projects.count }}
      />
      <FinalCta
        id="projects-cta"
        title={p.cta.title}
        text={p.cta.text}
        primaryCta={{ label: ctas.callLong, href: business.phoneHref }}
        secondaryCta={{ label: ctas.quoteLong, href: ctas.quoteHref }}
      />
    </>
  );
}
