import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/tailleur-luxembourg/components/ui/Breadcrumb";
import { Button } from "@/sites/tailleur-luxembourg/components/ui/Button";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";
import { Section, SectionHead } from "@/sites/tailleur-luxembourg/components/ui/Section";
import { Nuancier } from "@/sites/tailleur-luxembourg/components/sections/Nuancier";
import { PageIntro } from "@/sites/tailleur-luxembourg/components/sections/PageIntro";
import { defaultCloth, images } from "@/sites/tailleur-luxembourg/site.config";
import { getContent, getLocale } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import { buildMetadata } from "@/sites/tailleur-luxembourg/lib/seo";
import { clothCards } from "@/sites/tailleur-luxembourg/lib/catalog";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).cloths.seo, lang, paths: pathsInAllLocales("cloths") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.cloths;
  const cards = clothCards(c);
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.cloths, href: routePath(lang, "cloths") }]} />
      <PageIntro kicker={c.home.cloths.kicker} title={p.h1} intro={p.intro} />

      <Section tone="alt" labelledBy="cloths-fan">
        <SectionHead id="cloths-fan" title={c.home.cloths.title} highlight={c.home.cloths.highlight} text={c.home.cloths.text} />
        <Nuancier items={cards} defaultId={defaultCloth} groupLabel={c.home.cloths.groupLabel} labels={p.labels} link={{ label: c.ctas.appointment, href: routePath(lang, "appointment") }} jacket={{ src: images.swatchJacket, mask: images.swatchJacketMask }} />
      </Section>

      <Section labelledBy="cloths-list">
        <h2 id="cloths-list" className="sr-only">
          {p.h1}
        </h2>
        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((cl, i) => (
            <Reveal as="li" key={cl.id} index={i % 3}>
              <span aria-hidden="true" className={`cloth-${cl.id} block aspect-[4/3] border border-white/5 shadow-card`} />
              <p className="mt-5 text-xs uppercase tracking-[0.24em] text-accent">{cl.season}</p>
              <h3 className="mt-2 text-h3">{cl.name}</h3>
              <p className="mt-2 text-muted">{cl.text}</p>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 border-t border-accent/25 pt-4 text-sm">
                <dt className="text-muted">{p.labels.weight}</dt>
                <dd>{cl.weight}</dd>
                <dt className="text-muted">{p.labels.use}</dt>
                <dd>{cl.use}</dd>
                <dt className="text-muted">{p.labels.origin}</dt>
                <dd>{cl.origin}</dd>
              </dl>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="alt" labelledBy="cloths-advice">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <h2 id="cloths-advice" className="text-h2">
              {p.adviceTitle}
            </h2>
            <div className="mt-8">
              <Button href={routePath(lang, "appointment")}>{c.ctas.appointment}</Button>
            </div>
          </Reveal>
          <ol className="space-y-6">
            {p.advice.map((a, i) => (
              <Reveal as="li" key={a} index={i} className="flex gap-5 border-t border-accent/25 pt-6">
                <span aria-hidden="true" className="font-display text-2xl italic text-accent">
                  {["i", "ii", "iii"][i]}
                </span>
                <p className="text-muted">{a}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>
    </>
  );
}
