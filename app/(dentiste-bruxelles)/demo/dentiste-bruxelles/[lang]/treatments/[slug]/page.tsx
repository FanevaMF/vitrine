import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Breadcrumb } from "@/sites/dentiste-bruxelles/components/ui/Breadcrumb";
import { JsonLd } from "@/core/components/JsonLd";
import { Photo } from "@/sites/dentiste-bruxelles/components/ui/Photo";
import { Reveal } from "@/sites/dentiste-bruxelles/components/ui/Reveal";
import { Section } from "@/sites/dentiste-bruxelles/components/ui/Section";
import { Faq } from "@/sites/dentiste-bruxelles/components/sections/Faq";
import { FinalCta } from "@/sites/dentiste-bruxelles/components/sections/FinalCta";
import { PageIntro } from "@/sites/dentiste-bruxelles/components/sections/PageIntro";
import { treatmentIds, treatments } from "@/sites/dentiste-bruxelles/site.config";
import { locales, type Locale } from "@/sites/dentiste-bruxelles/i18n/config";
import { getContent, getLocale } from "@/sites/dentiste-bruxelles/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/dentiste-bruxelles/i18n/routes";
import { buildMetadata, faqJsonLd, serviceJsonLd } from "@/sites/dentiste-bruxelles/lib/seo";
import { durationLabel, sessionsLabel, treatmentIdFromSlug, treatmentItems } from "@/sites/dentiste-bruxelles/lib/treatments";

type Params = { lang: Locale; slug: string };

export const dynamicParams = false;
export async function generateStaticParams(): Promise<Params[]> {
  const out: Params[] = [];
  for (const lang of locales) {
    const c = await getContent(lang);
    for (const id of treatmentIds) out.push({ lang, slug: c.treatments.items[id].slug });
  }
  return out;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLocale();
  const c = await getContent(lang);
  const id = treatmentIdFromSlug(c, slug);
  if (!id) return {};
  const all = Object.fromEntries(await Promise.all(locales.map(async (l) => [l, (await getContent(l)).treatments.items[id].slug]))) as Record<Locale, string>;
  const t = c.treatments.items[id];
  return buildMetadata({ seo: { title: t.seoTitle, description: t.seoDescription }, lang, paths: pathsInAllLocales("treatments", (l) => [all[l]]) });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const lang = await getLocale();
  const c = await getContent(lang);
  const id = treatmentIdFromSlug(c, slug);
  if (!id) notFound();
  const t = c.treatments.items[id];
  const L = c.treatments.labels;
  const path = routePath(lang, "treatments", t.slug);
  const others = treatmentItems(lang, c).filter((o) => o.id !== id);

  return (
    <>
      <JsonLd data={[serviceJsonLd(lang, t.name, t.seoDescription, path), faqJsonLd(t.faq)]} />
      <Breadcrumb
        label={c.ui.breadcrumb}
        crumbs={[
          { label: c.nav.home, href: routePath(lang, "home") },
          { label: c.nav.treatments, href: routePath(lang, "treatments") },
          { label: t.name, href: path },
        ]}
      />
      <PageIntro title={t.name} intro={t.summary} />
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
          <div>
            {t.intro.map((p) => (
              <p key={p} className="mb-4 text-lead text-muted">
                {p}
              </p>
            ))}
            <dl className="mt-8 flex flex-wrap gap-3">
              <div className="rounded-(--radius-m) bg-surface px-5 py-3 shadow-chip">
                <dt className="text-sm text-muted">{L.duration}</dt>
                <dd className="m-0 font-display text-xl font-semibold">{durationLabel(c, id)}</dd>
              </div>
              <div className="rounded-(--radius-m) bg-surface px-5 py-3 shadow-chip">
                <dt className="text-sm text-muted">{L.sessions}</dt>
                <dd className="m-0 font-display text-xl font-semibold">{sessionsLabel(c, id)}</dd>
              </div>
            </dl>
            <h2 className="mt-14 text-[clamp(1.8rem,1.4rem+1.6vw,2.6rem)]">{L.how}</h2>
            <ol className="mt-6 space-y-4">
              {t.how.map((step, i) => (
                <Reveal as="li" key={step} index={i} className="flex items-start gap-4">
                  <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft font-display font-semibold text-accent">
                    {i + 1}
                  </span>
                  <span className="pt-1.5">{step}</span>
                </Reveal>
              ))}
            </ol>
            <h2 className="mt-14 text-[clamp(1.8rem,1.4rem+1.6vw,2.6rem)]">{L.good}</h2>
            <ul className="mt-6 space-y-3">
              {t.good.map((g) => (
                <li key={g} className="flex items-start gap-3 text-muted">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
          <Reveal variant="img" className="relative aspect-4/5 overflow-hidden rounded-t-full rounded-b-(--radius-xl) bg-alt lg:sticky lg:top-28 lg:self-start">
            <span className="reveal-img-inner absolute inset-0">
              <Photo src={treatments[id].image} alt={t.imageAlt} sizes="(min-width: 1024px) 480px, 100vw" priority />
            </span>
          </Reveal>
        </div>
      </Section>
      <Section labelledBy="treatment-faq" tone="white">
        <h2 id="treatment-faq" className="mb-10 text-h2">
          {L.faq}
        </h2>
        <Faq items={t.faq} />
        <h2 className="mb-6 mt-20 text-h3">{L.others}</h2>
        <ul className="flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o.id}>
              <Link href={o.href} className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-brand px-5 font-bold transition-colors duration-(--dur-fast) hover:bg-accent-soft">
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <div className="pt-16">
        <FinalCta id="treatment-cta" title={L.ctaTitle} highlight="" text={L.ctaText} primary={{ label: c.ctas.appointment, href: routePath(lang, "appointment") }} />
      </div>
    </>
  );
}
