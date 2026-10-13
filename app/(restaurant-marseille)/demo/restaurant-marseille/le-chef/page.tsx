import { SITE_BASE } from "@/sites/restaurant-marseille/base";
import type { Metadata } from "next";
import { ChefHat } from "lucide-react";
import { Breadcrumb } from "@/sites/restaurant-marseille/components/ui/Breadcrumb";
import { MediaFrame } from "@/sites/restaurant-marseille/components/ui/MediaFrame";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import { Commitments } from "@/sites/restaurant-marseille/components/sections/Commitments";
import { FinalCta } from "@/sites/restaurant-marseille/components/sections/FinalCta";
import { PageIntro } from "@/sites/restaurant-marseille/components/sections/PageIntro";
import { buildMetadata } from "@/sites/restaurant-marseille/lib/seo";
import { ctas, pages, settings, uiLabels } from "@/sites/restaurant-marseille/site.config";

const page = pages.chef;

export const metadata: Metadata = buildMetadata({ seo: page.seo, path: `${SITE_BASE}/le-chef` });

export default function ChefPage() {
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: page.h1, href: `${SITE_BASE}/le-chef` },
        ]}
      />
      <PageIntro title={page.h1} intro={page.intro} />

      <Section labelledBy="chef-story">
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,360px)_1fr] md:gap-14">
          <MediaFrame image={page.photo} sizes="(min-width: 768px) 360px, 100vw" className="aspect-[4/5] rounded-(--radius-card) shadow-soft" fallbackIcon={<ChefHat strokeWidth={1.25} />} />
          <div>
            <h2 id="chef-story" className="text-h2 font-display">
              {page.storyTitle}
            </h2>
            <blockquote className="mt-6 border-l-4 border-brand-600 pl-5 text-lead italic text-brand">
              <p>{page.quote}</p>
            </blockquote>
            {page.bio.map((para) => (
              <p key={para} className="mt-5">
                {para}
              </p>
            ))}
            {settings.isDemo ? <p className="mt-6 text-sm text-muted">{page.note}</p> : null}
          </div>
        </div>
      </Section>

      <Commitments id="chef-commitments" title={page.commitments.title} items={page.commitments.items} />

      <FinalCta id="chef-cta" title={page.cta.title} text={page.cta.text} primaryCta={{ label: ctas.primaryLong, href: ctas.primaryHref }} secondaryCta={{ label: ctas.menu, href: ctas.menuHref }} />
    </>
  );
}
