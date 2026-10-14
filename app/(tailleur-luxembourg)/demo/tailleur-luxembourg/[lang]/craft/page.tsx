import type { Metadata } from "next";
import { JsonLd } from "@/core/components/JsonLd";
import { Breadcrumb } from "@/sites/tailleur-luxembourg/components/ui/Breadcrumb";
import { Photo } from "@/sites/tailleur-luxembourg/components/ui/Photo";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";
import { Section, SectionHead } from "@/sites/tailleur-luxembourg/components/ui/Section";
import { Faq } from "@/sites/tailleur-luxembourg/components/sections/Faq";
import { FinalCta } from "@/sites/tailleur-luxembourg/components/sections/FinalCta";
import { PageIntro } from "@/sites/tailleur-luxembourg/components/sections/PageIntro";
import { Steps } from "@/sites/tailleur-luxembourg/components/sections/Steps";
import { images } from "@/sites/tailleur-luxembourg/site.config";
import { getContent, getLocale } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import { buildMetadata, faqJsonLd } from "@/sites/tailleur-luxembourg/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).craft.seo, lang, paths: pathsInAllLocales("craft") });
}

/** Couches de la veste : du dessus (étoffe) au dessous (doublure), décalées comme une vue éclatée. */
const LAYER_CLASSES = ["cloth-glen", "cloth-linen", "cloth-herringbone", "cloth-velvet"];

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.craft;
  return (
    <>
      <JsonLd data={faqJsonLd(c.faq)} />
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.craft, href: routePath(lang, "craft") }]} />
      <PageIntro kicker={c.home.steps.kicker} title={p.h1} intro={p.intro} />

      <Section labelledBy="craft-steps" className="pt-0 md:pt-0">
        <SectionHead id="craft-steps" title={p.stepsTitle} />
        <Steps items={c.steps} />
      </Section>

      <Section tone="alt" labelledBy="craft-layers">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Vue éclatée : la doublure en bas (peinte d'abord), l'étoffe en haut ; chaque couche se pose à son tour. */}
          <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md">
            {[...LAYER_CLASSES].reverse().map((cls, k) => (
              <Reveal key={cls} index={k} className="absolute inset-[16%]">
                <span
                  className={`${cls} block size-full rounded-t-[45%] shadow-card`}
                  style={{ transform: `translateY(${(1.5 - k) * 62}px) perspective(1400px) rotateX(58deg) rotateZ(-32deg)` }}
                />
              </Reveal>
            ))}
          </div>
          <div>
            <h2 id="craft-layers" className="text-h2">
              {p.layersTitle}
            </h2>
            <ol className="mt-8">
              {p.layers.map((l, i) => (
                <Reveal as="li" key={l.title} index={i} className="border-t border-accent/25 py-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-accent">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 text-h3">{l.title}</h3>
                  <p className="mt-1 text-muted">{l.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section labelledBy="craft-numbers">
        <h2 id="craft-numbers" className="sr-only">
          {p.h1}
        </h2>
        <dl className="grid grid-cols-2 gap-px border border-accent/25 bg-accent/25 lg:grid-cols-4">
          {p.numbers.map((n, i) => (
            <Reveal key={n.label} index={i} className="flex flex-col-reverse bg-page px-6 py-9">
              <dt className="mt-3 text-sm text-muted">{n.label}</dt>
              <dd className="font-display text-[clamp(2.6rem,2rem+2.4vw,4.4rem)] leading-none text-accent">{n.value}</dd>
            </Reveal>
          ))}
        </dl>
        <Reveal variant="img" className="relative mt-16 aspect-[21/9] overflow-hidden bg-alt">
          <span className="reveal-img-inner absolute inset-0">
            <Photo src={images.forms} alt={c.contact.imageAlt} sizes="(min-width: 1200px) 1150px, 100vw" />
          </span>
        </Reveal>
      </Section>

      <Section tone="alt" labelledBy="craft-faq">
        <SectionHead id="craft-faq" title={p.faqTitle} />
        <Faq items={c.faq} />
      </Section>

      <FinalCta
        id="craft-cta"
        kicker={c.home.final.kicker}
        title={c.home.final.title}
        highlight={c.home.final.highlight}
        text={c.home.final.text}
        primary={{ label: c.ctas.appointment, href: routePath(lang, "appointment") }}
        secondary={{ label: c.ctas.collection, href: routePath(lang, "bespoke") }}
      />
    </>
  );
}
