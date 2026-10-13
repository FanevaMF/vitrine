import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/paysagiste-lausanne/components/ui/Breadcrumb";
import { Section } from "@/sites/paysagiste-lausanne/components/ui/Section";
import { ContourLines } from "@/sites/paysagiste-lausanne/components/scene/ContourLines";
import { PageFinalCta } from "@/sites/paysagiste-lausanne/components/sections/PageFinalCta";
import { PageIntro } from "@/sites/paysagiste-lausanne/components/sections/PageIntro";
import { getContent, getLocale } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import { communes } from "@/sites/paysagiste-lausanne/site.config";
import { buildMetadata } from "@/sites/paysagiste-lausanne/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).area.seo, lang, paths: pathsInAllLocales("area") });
}

export default async function AreaPage() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const a = c.area;
  const crumbs = [
    { label: c.nav.home, href: routePath(lang, "home") },
    { label: a.h1, href: routePath(lang, "area") },
  ];
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={crumbs} />
      <PageIntro title={a.h1} intro={a.intro} />
      <Section labelledBy="area-list">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="area-list" className="text-h2 font-display">
              {a.listTitle}
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {communes.map((name) => (
                <li key={name} className="rounded-(--radius-pill) border-[1.5px] border-brand px-5 py-2 font-semibold text-brand">
                  {name}
                </li>
              ))}
            </ul>
            {a.text.map((p) => (
              <p key={p} className="mt-6 max-w-xl text-lead text-muted">
                {p}
              </p>
            ))}
            <p className="mt-6 max-w-xl font-semibold">{a.travel}</p>
          </div>
          <figure className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center overflow-hidden rounded-(--radius-media) bg-alt">
            <ContourLines className="absolute inset-0 size-full scale-125 text-brand-600/40" />
            <ContourLines className="absolute inset-0 size-full scale-75 text-brand-600/40" />
            <figcaption className="relative max-w-56 text-center text-sm text-muted">{a.mapLabel}</figcaption>
          </figure>
        </div>
      </Section>
      <PageFinalCta lang={lang} c={c} />
    </>
  );
}
