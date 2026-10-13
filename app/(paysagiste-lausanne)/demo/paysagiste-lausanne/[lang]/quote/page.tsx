import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/paysagiste-lausanne/components/ui/Breadcrumb";
import { Section } from "@/sites/paysagiste-lausanne/components/ui/Section";
import { QuoteForm } from "@/sites/paysagiste-lausanne/components/features/QuoteForm";
import { PageIntro } from "@/sites/paysagiste-lausanne/components/sections/PageIntro";
import { getContent, getLocale } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import { settings } from "@/sites/paysagiste-lausanne/site.config";
import { quoteOptionLists } from "@/sites/paysagiste-lausanne/lib/quoteOptions";
import { buildMetadata } from "@/sites/paysagiste-lausanne/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).quote.seo, lang, paths: pathsInAllLocales("quote") });
}

export default async function QuotePage() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const q = c.quote;
  const crumbs = [
    { label: c.nav.home, href: routePath(lang, "home") },
    { label: q.h1, href: routePath(lang, "quote") },
  ];
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={crumbs} />
      <PageIntro title={q.h1} intro={q.intro} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h2 id="quote-form-title" className="sr-only">
              {q.h1}
            </h2>
            <QuoteForm labels={q.form} options={quoteOptionLists(lang, c)} headingId="quote-form-title" privacyHref={routePath(lang, "privacy")} simulated={settings.formMode === "simulation"} />
          </div>
          <aside className="h-fit rounded-(--radius-card) bg-alt p-6 lg:sticky lg:top-28">
            <h2 className="text-h3 font-display">{q.sideTitle}</h2>
            <ol className="mt-5 space-y-4">
              {q.sidePoints.map((p, i) => (
                <li key={p} className="flex gap-4">
                  <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-(--radius-pill) bg-brand text-sm font-semibold text-accent-dark">
                    {i + 1}
                  </span>
                  {p}
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </Section>
    </>
  );
}
