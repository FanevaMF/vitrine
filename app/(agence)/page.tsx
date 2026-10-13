import type { CSSProperties } from "react";
import Link from "next/link";
import { Accessibility, ArrowRight, Globe2, LayoutTemplate, LockKeyhole, MapPinned, ShieldCheck } from "lucide-react";
import { Container } from "@/core/components/Container";
import { JsonLd } from "@/core/components/JsonLd";
import { Button } from "@/sites/agence/components/Button";
import { DemoCard } from "@/sites/agence/components/DemoCard";
import { Faq } from "@/sites/agence/components/Faq";
import { BrowserFrame, PhoneFrame } from "@/sites/agence/components/Frames";
import { Steps } from "@/sites/agence/components/Steps";
import { catalogue, catalogueStats, entryBySlug } from "@/sites/agence/catalogue";
import { home, steps } from "@/sites/agence/content";
import { buildMetadata } from "@/sites/agence/lib/seo";
import { brand } from "@/sites/agence/site.config";
import { absoluteUrl } from "@/sites/agence/url";

export const metadata = buildMetadata({ seo: home.seo, path: "/" });

/** Une icône par point « inclus », dans l'ordre du contenu. */
const includedIcons = [LayoutTemplate, MapPinned, Globe2, ShieldCheck, Accessibility, LockKeyhole];
const delay = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Home() {
  const h = home;
  const front = entryBySlug("dentiste-bruxelles")!;
  const back = entryBySlug("restaurant-marseille")!;
  const phone = entryBySlug("paysagiste-lausanne")!;
  const stats = [
    { value: catalogueStats.demos, label: h.stats.items.demos },
    { value: catalogueStats.countries, label: h.stats.items.countries },
    { value: catalogueStats.languages, label: h.stats.items.languages },
    { value: catalogueStats.pages, label: h.stats.items.pages },
  ];

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: brand.name, url: absoluteUrl("/"), inLanguage: "fr" }} />

      {/* Premier écran : promesse, deux actions, et trois démos en vitrine. */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(60rem_28rem_at_75%_10%,var(--accent-soft),transparent_70%)]" />
        <Container className="grid items-center gap-14 pb-20 pt-12 md:pt-20 lg:grid-cols-[1.02fr_1fr] lg:gap-12 lg:pb-28">
          <div>
            <p className="eyebrow hero-in" style={delay(0)}>
              {h.hero.eyebrow}
            </p>
            <h1 className="text-display hero-title mt-5">
              {h.hero.titleStart} <span className="highlight">{h.hero.titleHighlight}</span>.
            </h1>
            <p className="text-lead hero-in mt-7 max-w-xl text-muted" style={delay(2)}>
              {h.hero.lead}
            </p>
            <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={delay(3)}>
              <Button href={h.hero.primary.href}>{h.hero.primary.label}</Button>
              <Button href={h.hero.secondary.href} variant="secondary" arrow={false}>
                {h.hero.secondary.label}
              </Button>
            </div>
            <p className="hero-in mt-5 text-sm text-muted" style={delay(4)}>
              {h.hero.note}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-xl pb-10 pl-8 pt-10 sm:pl-14 lg:max-w-none">
            <BrowserFrame
              shot={{ src: back.captures.desktop, alt: "" }}
              address={back.demoHref}
              sizes="(min-width: 1024px) 34vw, 70vw"
              className="hero-frame absolute right-0 top-0 w-[78%] opacity-90"
            />
            <div className="hero-frame relative" style={delay(1)}>
              <BrowserFrame shot={{ src: front.captures.desktop, alt: front.captures.alt }} address={front.demoHref} sizes="(min-width: 1024px) 40vw, 90vw" priority />
            </div>
            <PhoneFrame shot={{ src: phone.captures.mobile, alt: phone.captures.alt }} sizes="(min-width: 1024px) 12vw, 30vw" className="hero-frame absolute bottom-0 left-0 w-[27%]" />
          </div>
        </Container>
      </section>

      {/* Chiffres du catalogue : calculés, jamais saisis. */}
      <section aria-labelledby="chiffres" className="on-dark bg-ink text-white">
        <Container className="py-12 md:py-14">
          <h2 id="chiffres" className="sr-only">
            {h.stats.title}
          </h2>
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse gap-1">
                <dt className="text-on-dark-muted">{s.label}</dt>
                <dd className="text-5xl font-bold tracking-tight text-white md:text-6xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Aperçu du catalogue */}
      <section aria-labelledby="catalogue" className="py-20 md:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">{h.catalogue.eyebrow}</p>
              <h2 id="catalogue" className="text-h2 mt-3">
                {h.catalogue.title}
              </h2>
              <p className="text-lead mt-5 text-muted">{h.catalogue.text}</p>
            </div>
            <Link href="/exemples" className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent">
              {h.catalogue.link}
              <ArrowRight aria-hidden="true" className="arrow size-4" strokeWidth={2.25} />
            </Link>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            {catalogue.map((entry) => (
              <li key={entry.slug} className="reveal">
                <DemoCard entry={entry} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Ce que chaque site inclut */}
      <section aria-labelledby="inclus" className="bg-alt py-20 md:py-28">
        <Container>
          <div className="max-w-2xl">
            <p className="eyebrow">{h.included.eyebrow}</p>
            <h2 id="inclus" className="text-h2 mt-3">
              {h.included.title}
            </h2>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {h.included.items.map((item, i) => {
              const Icon = includedIcons[i];
              return (
                <li key={item.title} className="reveal rounded-[1.5rem] bg-surface p-7 ring-1 ring-line">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
                  </span>
                  <h3 className="mt-5 text-xl">{item.title}</h3>
                  <p className="mt-2 text-muted">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Méthode */}
      <section aria-labelledby="methode" className="py-20 md:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">{h.method.eyebrow}</p>
              <h2 id="methode" className="text-h2 mt-3">
                {h.method.title}
              </h2>
            </div>
            <Link href="/methode" className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent">
              {h.method.link}
              <ArrowRight aria-hidden="true" className="arrow size-4" strokeWidth={2.25} />
            </Link>
          </div>
          <div className="mt-12">
            <Steps items={steps} />
          </div>
        </Container>
      </section>

      {/* Questions fréquentes */}
      <section aria-labelledby="faq" className="pb-20 md:pb-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 id="faq" className="text-h2">
            {h.faq.title}
          </h2>
          <Faq items={h.faq.items} />
        </Container>
      </section>

      {/* Appel final */}
      <section aria-labelledby="final" className="pb-20 md:pb-28">
        <Container>
          <div className="on-dark relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-white sm:px-12 md:py-20">
            <div aria-hidden="true" className="absolute -right-24 -top-24 size-80 rounded-full bg-accent/40 blur-3xl" />
            <h2 id="final" className="text-h2 relative max-w-2xl text-white">
              {h.final.title}
            </h2>
            <p className="text-lead relative mt-5 max-w-2xl text-on-dark-muted">{h.final.text}</p>
            <Button href="/contact" variant="on-dark" className="relative mt-9">
              {h.final.cta}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
