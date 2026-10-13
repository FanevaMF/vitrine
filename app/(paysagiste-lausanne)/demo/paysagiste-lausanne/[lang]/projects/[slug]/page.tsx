import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/sites/paysagiste-lausanne/components/ui/Breadcrumb";
import { Button } from "@/sites/paysagiste-lausanne/components/ui/Button";
import { Section } from "@/sites/paysagiste-lausanne/components/ui/Section";
import { TerraceScene } from "@/sites/paysagiste-lausanne/components/scene/TerraceScene";
import { MediaFrame } from "@/sites/paysagiste-lausanne/components/ui/MediaFrame";
import { imageAvailable } from "@/sites/paysagiste-lausanne/lib/images";
import { PageFinalCta } from "@/sites/paysagiste-lausanne/components/sections/PageFinalCta";
import { PageIntro } from "@/sites/paysagiste-lausanne/components/sections/PageIntro";
import { locales, type Locale } from "@/sites/paysagiste-lausanne/i18n/config";
import { getContent, getLocale } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import { routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import { projectIds, projects } from "@/sites/paysagiste-lausanne/site.config";
import { projectFacts, projectIdFromSlug } from "@/sites/paysagiste-lausanne/lib/projects";
import { buildMetadata } from "@/sites/paysagiste-lausanne/lib/seo";

type Params = { slug: string };

/** Une page par projet ET par langue (slug traduit). */
export async function generateStaticParams() {
  const all = await Promise.all(locales.map(async (lang) => ({ lang, c: await getContent(lang) })));
  return all.flatMap(({ lang, c }) => projectIds.map((id) => ({ lang, slug: c.projects.items[id].slug })));
}

async function load(slug: string) {
  const lang = await getLocale();
  const c = await getContent(lang);
  const id = projectIdFromSlug(c, slug);
  if (!id) notFound();
  return { lang, c, id };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang, c, id } = await load((await params).slug);
  const paths = Object.fromEntries(
    await Promise.all(locales.map(async (l) => [l, routePath(l, "projects", (await getContent(l)).projects.items[id].slug)])),
  ) as Record<Locale, string>;
  const seo = c.projectSeo[id];
  return buildMetadata({ seo: { title: seo.seoTitle, description: seo.seoDescription }, lang, paths });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { lang, c, id } = await load((await params).slug);
  const t = c.projects.items[id];
  const p = projects[id];
  const l = c.projects.labels;
  const [size, duration] = projectFacts(lang, c, id);
  const crumbs = [
    { label: c.nav.home, href: routePath(lang, "home") },
    { label: c.projects.h1, href: routePath(lang, "projects") },
    { label: t.title, href: routePath(lang, "projects", t.slug) },
  ];
  const facts: Array<[string, string]> = [
    [l.place, p.place],
    [l.size, size],
    [l.duration, duration],
    [l.season, c.projects.seasonNames[p.season]],
  ];
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={crumbs} />
      <PageIntro title={t.title} intro={t.text} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="space-y-10">
            <div className="relative aspect-[16/9] overflow-hidden rounded-(--radius-media)">
              {imageAvailable(p.image) ? (
                <MediaFrame image={{ src: p.image, alt: t.imageAlt }} sizes="(min-width:1024px) 45rem, 92vw" priority className="size-full" />
              ) : (
                <TerraceScene season={p.season} label={t.title} className="absolute inset-0 size-full" />
              )}
              <span className="absolute left-4 top-4 rounded-(--radius-pill) bg-page px-3 py-1 text-xs font-semibold text-brand">{c.ui.exampleTag}</span>
            </div>
            <div>
              <h2 className="text-h3 font-display">{l.challenge}</h2>
              <p className="mt-3 text-lead">{t.challenge}</p>
            </div>
            <div>
              <h2 className="text-h3 font-display">{l.solution}</h2>
              <p className="mt-3 text-lead">{t.solution}</p>
            </div>
          </div>
          <aside className="space-y-8">
            <dl className="rounded-(--radius-card) border border-line bg-surface p-6">
              {facts.map(([label, value]) => (
                <div key={label} className="border-b border-line py-3 first:pt-0 last:border-b-0 last:pb-0">
                  <dt className="eyebrow text-muted">{label}</dt>
                  <dd className="mt-1 font-semibold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <div>
              <h2 className="text-h3 font-display">{l.materials}</h2>
              <ul className="mt-3 space-y-2">
                {t.materials.map((m) => (
                  <li key={m} className="flex gap-3">
                    <span aria-hidden="true" className="mt-3 h-0.5 w-5 shrink-0 bg-brand-600" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <Button href={routePath(lang, "projects")} variant="secondary">
              {l.all}
            </Button>
          </aside>
        </div>
      </Section>
      <PageFinalCta lang={lang} c={c} />
    </>
  );
}
