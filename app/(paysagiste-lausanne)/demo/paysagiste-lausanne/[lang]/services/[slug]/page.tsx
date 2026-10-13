import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/sites/paysagiste-lausanne/components/ui/Breadcrumb";
import { JsonLd } from "@/core/components/JsonLd";
import { MediaFrame } from "@/sites/paysagiste-lausanne/components/ui/MediaFrame";
import { Section } from "@/sites/paysagiste-lausanne/components/ui/Section";
import { SectionTitle } from "@/sites/paysagiste-lausanne/components/ui/SectionTitle";
import { PlateArt } from "@/sites/paysagiste-lausanne/components/scene/PlateArt";
import { Faq } from "@/sites/paysagiste-lausanne/components/sections/Faq";
import { PageFinalCta } from "@/sites/paysagiste-lausanne/components/sections/PageFinalCta";
import { PageIntro } from "@/sites/paysagiste-lausanne/components/sections/PageIntro";
import { RulesList } from "@/sites/paysagiste-lausanne/components/sections/RulesList";
import { locales, type Locale } from "@/sites/paysagiste-lausanne/i18n/config";
import { getContent, getLocale } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import { routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import { serviceIds, services } from "@/sites/paysagiste-lausanne/site.config";
import { ruleItems } from "@/sites/paysagiste-lausanne/lib/rules";
import { buildMetadata, faqJsonLd, serviceJsonLd } from "@/sites/paysagiste-lausanne/lib/seo";
import { serviceIdFromSlug } from "@/sites/paysagiste-lausanne/lib/services";

type Params = { slug: string };

/** Une page par prestation ET par langue : le slug de l'adresse est traduit (/de/leistungen/trockenmauern). */
export async function generateStaticParams() {
  const all = await Promise.all(locales.map(async (lang) => ({ lang, c: await getContent(lang) })));
  return all.flatMap(({ lang, c }) => serviceIds.map((id) => ({ lang, slug: c.services.items[id].slug })));
}

async function load(slug: string) {
  const lang = await getLocale();
  const c = await getContent(lang);
  const id = serviceIdFromSlug(c, slug);
  if (!id) notFound();
  return { lang, c, id };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang, c, id } = await load((await params).slug);
  const d = c.serviceDetails[id];
  const paths = Object.fromEntries(
    await Promise.all(locales.map(async (l) => [l, routePath(l, "services", (await getContent(l)).services.items[id].slug)])),
  ) as Record<Locale, string>;
  return buildMetadata({ seo: { title: d.seoTitle, description: d.seoDescription }, lang, paths });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { lang, c, id } = await load((await params).slug);
  const t = c.services.items[id];
  const d = c.serviceDetails[id];
  const l = c.serviceLabels;
  const path = routePath(lang, "services", t.slug);
  const crumbs = [
    { label: c.nav.home, href: routePath(lang, "home") },
    { label: c.services.h1, href: routePath(lang, "services") },
    { label: t.name, href: path },
  ];
  const rules = ruleItems(c, d.rules);
  const others = serviceIds.filter((o) => o !== id);

  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={crumbs} />
      <JsonLd data={[serviceJsonLd(lang, t.name, d.seoDescription, path), faqJsonLd(d.faq)]} />
      <PageIntro title={t.name} intro={t.summary} />

      <Section labelledBy="service-includes">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            {d.intro.map((p) => (
              <p key={p} className="mb-5 text-lead">
                {p}
              </p>
            ))}
            <h2 id="service-includes" className="mt-10 text-h3 font-display">
              {l.includes}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {d.includes.map((item) => (
                <li key={item} className="flex gap-3 rounded-(--radius-soft) bg-alt px-4 py-3">
                  <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-[50%_50%_50%_0] bg-brand-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <MediaFrame
              image={{ src: services[id].image, alt: t.imageAlt }}
              sizes="(min-width:1024px) 36rem, 92vw"
              priority
              className="aspect-[4/3] rounded-(--radius-media)"
              fallbackIcon={<PlateArt id={id} className="size-full text-brand" />}
            />
            <p lang="la" className="text-sm italic text-muted">
              {services[id].latin}
            </p>
            <aside aria-labelledby="service-tips" className="rounded-(--radius-card) border-[1.5px] border-brand p-6">
              <h2 id="service-tips" className="eyebrow text-brand">
                {l.tips}
              </h2>
              <ul className="mt-3 space-y-3">
                {d.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </Section>

      {rules.length > 0 ? (
        <Section tone="light" labelledBy="service-rules">
          <SectionTitle id="service-rules" title={l.rules} subtitle={c.rules.intro} />
          <RulesList items={rules} sourceLabel={l.source} checked={c.rules.checked} />
        </Section>
      ) : null}

      <Faq id="service-faq" title={l.faq} items={d.faq} />

      <Section labelledBy="service-others" className="pt-0 md:pt-0 lg:pt-0">
        <h2 id="service-others" className="text-h3 font-display">
          {l.others}
        </h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {others.map((o) => (
            <li key={o}>
              <Link
                href={routePath(lang, "services", c.services.items[o].slug)}
                className="inline-flex min-h-11 items-center rounded-(--radius-pill) border-[1.5px] border-brand px-5 font-semibold text-brand transition-colors duration-(--dur-fast) hover:bg-brand hover:text-white"
              >
                {c.services.items[o].name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <PageFinalCta lang={lang} c={c} />
    </>
  );
}
