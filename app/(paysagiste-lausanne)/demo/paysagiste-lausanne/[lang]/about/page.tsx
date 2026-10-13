import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/paysagiste-lausanne/components/ui/Breadcrumb";
import { Card } from "@/sites/paysagiste-lausanne/components/ui/Card";
import { MediaFrame } from "@/sites/paysagiste-lausanne/components/ui/MediaFrame";
import { Section } from "@/sites/paysagiste-lausanne/components/ui/Section";
import { SectionTitle } from "@/sites/paysagiste-lausanne/components/ui/SectionTitle";
import { PageFinalCta } from "@/sites/paysagiste-lausanne/components/sections/PageFinalCta";
import { PageIntro } from "@/sites/paysagiste-lausanne/components/sections/PageIntro";
import { Steps } from "@/sites/paysagiste-lausanne/components/sections/Steps";
import { images } from "@/sites/paysagiste-lausanne/site.config";
import { getContent, getLocale } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import { buildMetadata } from "@/sites/paysagiste-lausanne/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).about.seo, lang, paths: pathsInAllLocales("about") });
}

export default async function AboutPage() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const a = c.about;
  const crumbs = [
    { label: c.nav.home, href: routePath(lang, "home") },
    { label: a.h1, href: routePath(lang, "about") },
  ];
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={crumbs} />
      <PageIntro title={a.h1} intro={a.intro} />
      <Section labelledBy="about-story">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="max-w-3xl">
            <h2 id="about-story" className="text-h2 font-display">
              {a.storyTitle}
            </h2>
            {a.story.map((p) => (
              <p key={p} className="mt-5 text-lead text-muted">
                {p}
              </p>
            ))}
          </div>
          <MediaFrame image={{ src: images.about, alt: a.imageAlt }} sizes="(min-width:1024px) 36rem, 92vw" className="aspect-[4/3] rounded-(--radius-media)" />
        </div>
      </Section>
      <Section tone="light" labelledBy="about-audience">
        <SectionTitle id="about-audience" title={a.audienceTitle} />
        <ul className="grid gap-5 md:grid-cols-3">
          {a.audience.map((v, i) => (
            <li key={v.title} className="rounded-(--radius-card) border border-line bg-surface p-6">
              <span aria-hidden="true" className="font-display text-4xl text-brand-600/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-h3 font-display">{v.title}</h3>
              <p className="mt-2 text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Steps id="about-method" title={a.methodTitle} items={a.steps} />
      <Section labelledBy="about-values">
        <SectionTitle id="about-values" title={a.valuesTitle} />
        <ul className="grid gap-5 md:grid-cols-3">
          {a.values.map((v) => (
            <li key={v.title}>
              <Card className="h-full">
                <h3 className="text-h3 font-display">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <PageFinalCta lang={lang} c={c} />
    </>
  );
}
