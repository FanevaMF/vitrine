import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/core/components/JsonLd";
import { Breadcrumb } from "@/sites/tailleur-luxembourg/components/ui/Breadcrumb";
import { Button } from "@/sites/tailleur-luxembourg/components/ui/Button";
import { Photo } from "@/sites/tailleur-luxembourg/components/ui/Photo";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";
import { Section, SectionHead } from "@/sites/tailleur-luxembourg/components/ui/Section";
import { Collection } from "@/sites/tailleur-luxembourg/components/sections/Collection";
import { Faq } from "@/sites/tailleur-luxembourg/components/sections/Faq";
import { FinalCta } from "@/sites/tailleur-luxembourg/components/sections/FinalCta";
import { PageIntro } from "@/sites/tailleur-luxembourg/components/sections/PageIntro";
import { images, pieceIds, pieces, type PieceId } from "@/sites/tailleur-luxembourg/site.config";
import { locales, type Locale } from "@/sites/tailleur-luxembourg/i18n/config";
import { getContent, getLocale } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import type { Content } from "@/sites/tailleur-luxembourg/i18n/content/fr";
import { pathsInAllLocales, routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import { buildMetadata, faqJsonLd, serviceJsonLd } from "@/sites/tailleur-luxembourg/lib/seo";
import { collectionItems, price } from "@/sites/tailleur-luxembourg/lib/catalog";
import { fillTemplate } from "@/core/lib/utils";

type Params = { lang: Locale; slug: string };

const idFromSlug = (c: Content, slug: string) => pieceIds.find((id) => c.pieces.items[id].slug === slug);

export const dynamicParams = false;
export async function generateStaticParams(): Promise<Params[]> {
  const out: Params[] = [];
  for (const lang of locales) {
    const c = await getContent(lang);
    for (const id of pieceIds) out.push({ lang, slug: c.pieces.items[id].slug });
  }
  return out;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLocale();
  const c = await getContent(lang);
  const id = idFromSlug(c, slug);
  if (!id) return {};
  const all = Object.fromEntries(await Promise.all(locales.map(async (l) => [l, (await getContent(l)).pieces.items[id].slug]))) as Record<Locale, string>;
  const t = c.pieces.items[id];
  return buildMetadata({ seo: { title: t.seoTitle, description: t.seoDescription }, lang, paths: pathsInAllLocales("bespoke", (l) => [all[l]]) });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const lang = await getLocale();
  const c = await getContent(lang);
  const id: PieceId | undefined = idFromSlug(c, slug);
  if (!id) notFound();
  const t = c.pieces.items[id];
  const d = pieces[id];
  const L = c.pieces.labels;
  const path = routePath(lang, "bespoke", t.slug);
  const others = collectionItems(lang, c, pieceIds.filter((o) => o !== id).slice(0, 3));
  const facts = [
    { label: L.price, value: `${c.ui.from} ${price(lang, d.from)}` },
    { label: L.timing, value: fillTemplate(c.ui.weeks, d.weeks) },
    { label: L.fittings, value: d.fittings === 1 ? c.ui.fittings.one : fillTemplate(c.ui.fittings.many, { n: d.fittings }) },
  ];

  return (
    <>
      <JsonLd data={[serviceJsonLd(lang, t.name, t.seoDescription, path), faqJsonLd(t.faq)]} />
      <Breadcrumb
        label={c.ui.breadcrumb}
        crumbs={[
          { label: c.nav.home, href: routePath(lang, "home") },
          { label: c.nav.bespoke, href: routePath(lang, "bespoke") },
          { label: t.name, href: path },
        ]}
      />
      <PageIntro kicker={fillTemplate(c.ui.pieceNumber, { n: pieceIds.indexOf(id) + 1 })} title={t.name} intro={t.summary} />

      <Section className="pt-0 md:pt-0">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Photo principale (élément LCP probable) : affichée d'emblée, sans animation d'apparition. */}
          <div className="relative aspect-4/5 overflow-hidden rounded-t-full bg-alt shadow-deep lg:sticky lg:top-28 lg:self-start">
            <Photo src={images[d.image]} alt={t.imageAlt} position={d.focus} sizes="(min-width: 1024px) 560px, 100vw" priority />
          </div>
          <div>
            {t.intro.map((p) => (
              <p key={p} className="mt-4 text-lead text-muted first:mt-0">
                {p}
              </p>
            ))}
            <dl className="mt-10 grid grid-cols-1 border-y border-accent/30 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="border-accent/30 py-5 sm:border-l sm:px-5 sm:first:border-l-0 sm:first:pl-0">
                  <dt className="text-xs uppercase tracking-[0.24em] text-accent">{f.label}</dt>
                  <dd className="mt-1.5 font-display text-xl">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-muted">{c.ui.priceNote}</p>
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              {[
                { title: L.choices, list: t.choices },
                { title: L.included, list: t.included },
              ].map((b) => (
                <Reveal key={b.title}>
                  <h2 className="text-h3">{b.title}</h2>
                  <ul className="mt-4 space-y-2.5">
                    {b.list.map((li) => (
                      <li key={li} className="flex gap-3 text-muted">
                        <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-accent" />
                        {li}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
            <div className="mt-12 flex flex-wrap gap-3.5">
              <Button href={routePath(lang, "appointment")}>{c.ctas.appointment}</Button>
              <Button href={routePath(lang, "cloths")} variant="ghost">
                {c.nav.cloths}
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="piece-faq" tone="alt">
        <SectionHead id="piece-faq" title={L.faq} />
        <Faq items={t.faq} />
      </Section>

      <Section labelledBy="piece-others">
        <SectionHead id="piece-others" title={L.others} />
        <Collection items={others} />
      </Section>

      <FinalCta
        id="piece-cta"
        kicker={c.home.final.kicker}
        title={c.home.final.title}
        highlight={c.home.final.highlight}
        text={c.home.final.text}
        primary={{ label: c.ctas.appointment, href: routePath(lang, "appointment") }}
        secondary={{ label: c.ctas.write, href: routePath(lang, "contact") }}
      />
    </>
  );
}
