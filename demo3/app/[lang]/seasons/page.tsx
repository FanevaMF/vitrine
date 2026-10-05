import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PageFinalCta } from "@/components/sections/PageFinalCta";
import { PageIntro } from "@/components/sections/PageIntro";
import { SeasonSelector } from "@/components/sections/SeasonSelector";
import { RulesList } from "@/components/sections/RulesList";
import { ruleItems } from "@/lib/rules";
import { seasonImages } from "@/site.config";
import { imageAvailable } from "@/lib/images";
import { getContent, getLocale } from "@/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/i18n/routes";
import { buildMetadata } from "@/lib/seo";

const SEASONS = ["spring", "summer", "autumn", "winter"] as const;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).seasonsPage.seo, lang, paths: pathsInAllLocales("seasons") });
}

export default async function SeasonsPage() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const s = c.home.seasons;
  const crumbs = [
    { label: c.nav.home, href: routePath(lang, "home") },
    { label: c.seasonsPage.h1, href: routePath(lang, "seasons") },
  ];
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={crumbs} />
      <PageIntro title={c.seasonsPage.h1} intro={c.seasonsPage.intro} />
      <Section>
        <SeasonSelector tablistLabel={s.tablistLabel} items={SEASONS.map((key) => ({ key, ...s.items[key], image: imageAvailable(seasonImages[key]) ? seasonImages[key] : undefined }))} cta={{ label: s.cta, href: routePath(lang, "quote") }} />
      </Section>
      <Section tone="light" labelledBy="seasons-glance">
        <SectionTitle id="seasons-glance" title={c.seasonsPage.glanceTitle} subtitle={c.seasonsPage.note} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SEASONS.map((key) => (
            <li key={key} className="rounded-(--radius-card) border border-line bg-surface p-6">
              <h3 className="text-h3 font-display">{s.items[key].name}</h3>
              <p className="eyebrow mt-1 text-muted">{s.items[key].period}</p>
              <ul className="mt-4 space-y-2 text-muted">
                {s.items[key].tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>
      <Section labelledBy="seasons-rules">
        <SectionTitle id="seasons-rules" title={c.rules.title} subtitle={c.rules.intro} />
        <RulesList items={ruleItems(c)} sourceLabel={c.serviceLabels.source} checked={c.rules.checked} columns={3} />
      </Section>
      <PageFinalCta lang={lang} c={c} />
    </>
  );
}
