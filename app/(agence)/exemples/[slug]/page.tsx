import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { Container } from "@/core/components/Container";
import { Button } from "@/sites/agence/components/Button";
import { BrowserFrame, PhoneFrame } from "@/sites/agence/components/Frames";
import { PageIntro } from "@/sites/agence/components/PageIntro";
import { Swatches } from "@/sites/agence/components/Swatches";
import { catalogue, countryNames, entryBySlug, langNames } from "@/sites/agence/catalogue";
import { catalogueIndex, fiche as f, ui } from "@/sites/agence/content";
import { buildMetadata } from "@/sites/agence/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return catalogue.map((e) => ({ slug: e.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = entryBySlug((await params).slug);
  return entry ? buildMetadata({ seo: entry.seo, path: `/exemples/${entry.slug}` }) : {};
}

export default async function Fiche({ params }: Props) {
  const entry = entryBySlug((await params).slug);
  if (!entry) notFound();
  const others = catalogue.filter((e) => e.slug !== entry.slug);
  const facts = [
    { term: f.country, value: countryNames[entry.country] },
    { term: f.languages, value: entry.locales.map((l) => langNames[l]).join(", ") },
    { term: f.pages, value: entry.locales.length > 1 ? `${entry.pages}, ${f.allLanguages}` : String(entry.pages) },
  ];

  return (
    <>
      <PageIntro
        crumbs={[
          { label: ui.home, href: "/" },
          { label: catalogueIndex.title, href: "/exemples" },
          { label: entry.name, href: `/exemples/${entry.slug}` },
        ]}
        eyebrow={`${f.eyebrow} · ${entry.name}`}
        title={f.title(entry.trade, entry.city)}
        lead={entry.summary}
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href={entry.demoHref}>{f.open}</Button>
          <Button href={`/contact?exemple=${entry.slug}`} variant="secondary" arrow={false}>
            {f.want}
          </Button>
        </div>
      </PageIntro>

      {/* Captures : ordinateur et mobile */}
      <section className="bg-alt py-12 md:py-16">
        <Container className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <figure>
            <BrowserFrame shot={{ src: entry.captures.desktop, alt: entry.captures.alt }} address={entry.demoHref} sizes="(min-width: 1200px) 860px, (min-width: 768px) 70vw, 92vw" priority />
            <figcaption className="mt-3 text-sm text-muted">{f.captureDesktop}</figcaption>
          </figure>
          <figure className="mx-auto w-56 md:w-60">
            <PhoneFrame shot={{ src: entry.captures.mobile, alt: entry.captures.alt }} sizes="240px" />
            <figcaption className="mt-3 text-center text-sm text-muted">{f.captureMobile}</figcaption>
          </figure>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-h2">{f.shows}</h2>
            <ul className="mt-8 space-y-4">
              {entry.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-lg">
                  <span className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <h2 className="mt-14 text-2xl">{f.tour}</h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {entry.tour.map((t) => (
                <li key={t.path}>
                  <a href={`${entry.base}${t.path}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-surface px-4 font-medium ring-1 ring-line transition-colors duration-(--dur-fast) hover:ring-ink/40">
                    {t.label}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-12 flex items-start gap-3 rounded-2xl bg-alt p-5 text-sm">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              {f.honesty}
            </p>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[1.5rem] bg-surface p-6 ring-1 ring-line">
              <h2 className="text-xl">{f.identity}</h2>
              <p className="mt-4 text-sm text-muted">{f.concept}</p>
              <p className="text-lg font-semibold">« {entry.concept} »</p>
              <p className="mt-5 text-sm text-muted">{f.palette}</p>
              <div className="mt-2">
                <Swatches colors={entry.palette} size="lg" />
              </div>
              <p className="mt-5 text-sm text-muted">{f.fonts}</p>
              <p>
                <span className="font-semibold">{f.headingFont} :</span> {entry.fonts.heading} · <span className="font-semibold">{f.bodyFont} :</span> {entry.fonts.body}
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-surface p-6 ring-1 ring-line">
              <h2 className="text-xl">{f.market}</h2>
              <dl className="mt-4 divide-y divide-line">
                {facts.map((fact) => (
                  <div key={fact.term} className="flex justify-between gap-4 py-3">
                    <dt className="text-muted">{fact.term}</dt>
                    <dd className="text-right font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </Container>
      </section>

      <section aria-labelledby="autres" className="border-t border-line py-16 md:py-20">
        <Container>
          <h2 id="autres" className="text-2xl">
            {f.others}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((e) => (
              <li key={e.slug}>
                <Link href={`/exemples/${e.slug}`} className="group flex h-full flex-col rounded-[1.5rem] bg-surface p-6 ring-1 ring-line transition-shadow duration-(--dur-base) hover:shadow-[var(--shadow-lift)]">
                  <span className="eyebrow">
                    {e.trade} · {e.city}
                  </span>
                  <span className="mt-2 text-xl font-bold tracking-tight">{e.name}</span>
                  <span className="mt-auto pt-4">
                    <Swatches colors={e.palette} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
