import type { Metadata } from "next";
import { JsonLd } from "@/core/components/JsonLd";
import { Breadcrumb } from "@/sites/tailleur-luxembourg/components/ui/Breadcrumb";
import { Button } from "@/sites/tailleur-luxembourg/components/ui/Button";
import { Photo } from "@/sites/tailleur-luxembourg/components/ui/Photo";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";
import { Section } from "@/sites/tailleur-luxembourg/components/ui/Section";
import { PageIntro } from "@/sites/tailleur-luxembourg/components/sections/PageIntro";
import { TextSections } from "@/sites/tailleur-luxembourg/components/sections/TextSections";
import { images } from "@/sites/tailleur-luxembourg/site.config";
import { getContent, getLocale } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import { buildMetadata, serviceJsonLd } from "@/sites/tailleur-luxembourg/lib/seo";
import { price } from "@/sites/tailleur-luxembourg/lib/catalog";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).alterations.seo, lang, paths: pathsInAllLocales("alterations") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.alterations;
  const path = routePath(lang, "alterations");
  return (
    <>
      <JsonLd data={serviceJsonLd(lang, p.h1, p.seo.description, path)} />
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.alterations, href: path }]} />
      <PageIntro kicker={c.tagline} title={p.h1} intro={p.intro} />
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-h3">{p.listTitle}</h2>
            <dl className="mt-4">
              {p.items.map((it, i) => (
                <Reveal key={it.label} index={i} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                  <dt>{it.label}</dt>
                  <dd className="font-display text-xl">
                    <span className="mr-2 font-sans text-sm text-muted">{c.ui.from}</span>
                    {price(lang, it.from)}
                  </dd>
                </Reveal>
              ))}
            </dl>
            <p className="mt-3 text-sm text-muted">{p.note}</p>
            <div className="mt-12">
              <TextSections sections={p.sections} bare />
            </div>
            <div className="mt-10">
              <Button href={routePath(lang, "appointment")}>{c.ctas.appointment}</Button>
            </div>
          </div>
          <Reveal variant="img" className="relative aspect-4/5 overflow-hidden rounded-t-full bg-alt shadow-deep lg:sticky lg:top-28 lg:self-start">
            <span className="reveal-img-inner absolute inset-0">
              <Photo src={images.sleeve} alt={c.home.details.items[0].alt} sizes="(min-width: 1024px) 560px, 100vw" />
            </span>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
