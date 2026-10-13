import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Breadcrumb } from "@/sites/dentiste-bruxelles/components/ui/Breadcrumb";
import { Photo } from "@/sites/dentiste-bruxelles/components/ui/Photo";
import { Section, SectionHead } from "@/sites/dentiste-bruxelles/components/ui/Section";
import { Commitments } from "@/sites/dentiste-bruxelles/components/sections/Commitments";
import { FinalCta } from "@/sites/dentiste-bruxelles/components/sections/FinalCta";
import { PageIntro } from "@/sites/dentiste-bruxelles/components/sections/PageIntro";
import { VisitStory } from "@/sites/dentiste-bruxelles/components/sections/VisitStory";
import { images, visitImages } from "@/sites/dentiste-bruxelles/site.config";
import { getContent, getLocale } from "@/sites/dentiste-bruxelles/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/dentiste-bruxelles/i18n/routes";
import { buildMetadata } from "@/sites/dentiste-bruxelles/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).visit.seo, lang, paths: pathsInAllLocales("visit") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.visit;
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.visit, href: routePath(lang, "visit") }]} />
      <PageIntro title={p.h1} intro={p.intro} />
      <Section labelledBy="visit-steps" tone="white" className="rounded-t-(--radius-xl)">
        <SectionHead id="visit-steps" title={p.stepsTitle} />
        <VisitStory
          steps={c.visitSteps}
          stageImages={visitImages.map((k) => <Photo key={k} src={images[k]} alt="" sizes="(min-width: 1024px) 560px, 100vw" />)}
          stepImages={visitImages.map((k, i) => <Photo key={k} src={images[k]} alt={c.visitSteps[i].imageAlt} sizes="100vw" />)}
        />
      </Section>
      <Section labelledBy="visit-commitments">
        <SectionHead id="visit-commitments" title={p.commitmentsTitle} />
        <Commitments items={c.commitments} />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-(--radius-l) bg-surface p-8 shadow-soft">
            <h2 className="text-h3">{p.bringTitle}</h2>
            <ul className="mt-5 space-y-3">
              {p.bring.map((b) => (
                <li key={b} className="flex items-start gap-3 text-muted">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="on-dark rounded-(--radius-l) bg-brand p-8 text-page shadow-soft">
            <h2 className="text-h3 text-page">{p.calmTitle}</h2>
            <p className="mt-4 text-on-dark-muted">{p.calmText}</p>
          </div>
        </div>
      </Section>
      <FinalCta id="visit-cta" title={c.home.final.title} highlight={c.home.final.highlight} text={c.home.final.text} primary={{ label: c.ctas.appointment, href: routePath(lang, "appointment") }} />
    </>
  );
}
