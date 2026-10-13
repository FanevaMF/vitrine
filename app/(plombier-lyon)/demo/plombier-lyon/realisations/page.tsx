import { SITE_BASE } from "@/sites/plombier-lyon/base";
import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/plombier-lyon/components/ui/Breadcrumb";
import { FinalCta } from "@/sites/plombier-lyon/components/sections/FinalCta";
import { PageIntro } from "@/sites/plombier-lyon/components/sections/PageIntro";
import { ProjectsList } from "@/sites/plombier-lyon/components/sections/ProjectsList";
import { withMediaAvailability } from "@/sites/plombier-lyon/lib/images";
import { buildMetadata } from "@/sites/plombier-lyon/lib/seo";
import { business, ctas, pages, projects, settings, uiLabels } from "@/sites/plombier-lyon/site.config";

export const metadata: Metadata = buildMetadata({ seo: pages.projects.seo, path: `${SITE_BASE}/realisations` });

export default function ProjectsPage() {
  const p = pages.projects;
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: p.h1, href: `${SITE_BASE}/realisations` },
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
