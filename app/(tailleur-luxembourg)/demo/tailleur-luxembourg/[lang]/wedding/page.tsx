import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/tailleur-luxembourg/components/ui/Breadcrumb";
import { Button } from "@/sites/tailleur-luxembourg/components/ui/Button";
import { Photo } from "@/sites/tailleur-luxembourg/components/ui/Photo";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";
import { Section } from "@/sites/tailleur-luxembourg/components/ui/Section";
import { FinalCta } from "@/sites/tailleur-luxembourg/components/sections/FinalCta";
import { PageIntro } from "@/sites/tailleur-luxembourg/components/sections/PageIntro";
import { TextSections } from "@/sites/tailleur-luxembourg/components/sections/TextSections";
import { images } from "@/sites/tailleur-luxembourg/site.config";
import { getContent, getLocale } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import { buildMetadata, serviceJsonLd } from "@/sites/tailleur-luxembourg/lib/seo";
import { price } from "@/sites/tailleur-luxembourg/lib/catalog";
import { JsonLd } from "@/core/components/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).wedding.seo, lang, paths: pathsInAllLocales("wedding") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.wedding;
  const path = routePath(lang, "wedding");
  return (
    <>
      <JsonLd data={serviceJsonLd(lang, p.h1, p.seo.description, path)} />
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.wedding, href: path }]} />
      <PageIntro kicker={c.home.wedding.kicker} title={p.h1} intro={p.intro} />

      <Section className="pt-0 md:pt-0">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          {/* Photo principale (élément LCP probable) : affichée d'emblée, sans animation d'apparition. */}
          <div className="relative aspect-[4/3] overflow-hidden bg-alt shadow-deep lg:sticky lg:top-28 lg:self-start">
            <Photo src={images.wedding} alt={p.imageAlt} sizes="(min-width: 1024px) 600px, 100vw" priority />
          </div>
          <div>
            <h2 className="text-h3">{p.timelineTitle}</h2>
            <ol className="relative mt-6 border-l border-dashed border-accent/60 pl-8">
              {p.timeline.map((t, i) => (
                <Reveal as="li" key={t.when} index={i} className="relative pb-8 last:pb-0">
                  <span aria-hidden="true" className="absolute -left-[2.4rem] top-1.5 size-3 rounded-full bg-accent shadow-[0_0_0_4px_var(--bg)]" />
                  <p className="text-xs uppercase tracking-[0.24em] text-accent">{t.when}</p>
                  <p className="mt-1">{t.what}</p>
                </Reveal>
              ))}
            </ol>
            <div className="mt-12">
              <TextSections sections={p.sections} bare />
            </div>
            <div className="mt-12 border-t border-accent/30 pt-8">
              <h2 className="text-h3">{p.priceTitle}</h2>
              <dl className="mt-4">
                {p.prices.map((pr) => (
                  <div key={pr.label} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                    <dt>{pr.label}</dt>
                    <dd className="font-display text-xl">
                      <span className="mr-2 font-sans text-sm text-muted">{c.ui.from}</span>
                      {price(lang, pr.from)}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm text-muted">{c.ui.priceNote}</p>
              <div className="mt-8">
                <Button href={routePath(lang, "appointment")}>{c.ctas.appointment}</Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <FinalCta
        id="wedding-cta"
        kicker={c.home.final.kicker}
        title={c.home.wedding.title}
        highlight={c.home.wedding.highlight}
        text={c.home.final.text}
        primary={{ label: c.ctas.appointment, href: routePath(lang, "appointment") }}
        secondary={{ label: c.ctas.collection, href: routePath(lang, "bespoke") }}
      />
    </>
  );
}
