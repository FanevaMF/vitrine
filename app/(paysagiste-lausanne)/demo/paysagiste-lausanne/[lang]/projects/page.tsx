import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/paysagiste-lausanne/components/ui/Breadcrumb";
import { Section } from "@/sites/paysagiste-lausanne/components/ui/Section";
import { PageFinalCta } from "@/sites/paysagiste-lausanne/components/sections/PageFinalCta";
import { PageIntro } from "@/sites/paysagiste-lausanne/components/sections/PageIntro";
import { CaseStudies } from "@/sites/paysagiste-lausanne/components/sections/CaseStudies";
import { getContent, getLocale } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import { projectItems } from "@/sites/paysagiste-lausanne/lib/projects";
import { buildMetadata } from "@/sites/paysagiste-lausanne/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).projects.seo, lang, paths: pathsInAllLocales("projects") });
}

export default async function ProjectsPage() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const crumbs = [
    { label: c.nav.home, href: routePath(lang, "home") },
    { label: c.projects.h1, href: routePath(lang, "projects") },
  ];
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={crumbs} />
      <PageIntro title={c.projects.h1} intro={c.projects.intro} />
      <Section>
        <CaseStudies
          items={projectItems(lang, c).map((p) => ({ ...p, challenge: c.projects.items[p.id as keyof typeof c.projects.items].challenge, solution: c.projects.items[p.id as keyof typeof c.projects.items].solution }))}
          labels={{ challenge: c.projects.labels.challenge, solution: c.projects.labels.solution, view: c.projects.labels.view }}
          exampleTag={c.ui.exampleTag}
        />
      </Section>
      <PageFinalCta lang={lang} c={c} />
    </>
  );
}
