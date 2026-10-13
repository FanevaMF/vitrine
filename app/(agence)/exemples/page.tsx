import { Info } from "lucide-react";
import { Container } from "@/core/components/Container";
import { JsonLd } from "@/core/components/JsonLd";
import { CatalogueGrid, type FilterGroup } from "@/sites/agence/components/CatalogueGrid";
import { DemoCard } from "@/sites/agence/components/DemoCard";
import { PageIntro } from "@/sites/agence/components/PageIntro";
import { catalogue, countryNames, featureNames, langNames, sectorNames, type Country, type Feature, type Lang, type Sector } from "@/sites/agence/catalogue";
import { catalogueIndex as c, ui } from "@/sites/agence/content";
import { buildMetadata } from "@/sites/agence/lib/seo";
import { absoluteUrl } from "@/sites/agence/url";

export const metadata = buildMetadata({ seo: c.seo, path: "/exemples" });

/** Options d'un filtre : seulement les valeurs présentes dans le catalogue, dans l'ordre d'apparition. */
const present = <T extends string>(values: T[], names: Record<T, string>) => [...new Set(values)].map((value) => ({ value, label: names[value] }));

export default function Catalogue() {
  const groups: FilterGroup[] = [
    { key: "sector", label: c.filters.sector, options: present<Sector>(catalogue.map((e) => e.sector), sectorNames) },
    { key: "country", label: c.filters.country, options: present<Country>(catalogue.map((e) => e.country), countryNames) },
    { key: "language", label: c.filters.language, options: present<Lang>(catalogue.flatMap((e) => [...e.locales]), langNames) },
    { key: "feature", label: c.filters.feature, options: present<Feature>(catalogue.flatMap((e) => [...e.features]), featureNames) },
  ];
  const items = catalogue.map((entry) => ({
    slug: entry.slug,
    sector: entry.sector,
    country: entry.country,
    languages: entry.locales,
    features: entry.features,
    card: <DemoCard entry={entry} headingLevel="h2" />,
  }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: c.title,
          url: absoluteUrl("/exemples"),
          inLanguage: "fr",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: catalogue.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/exemples/${e.slug}`), name: `${e.name} — ${e.trade} à ${e.city} (démo)` })),
          },
        }}
      />
      <PageIntro crumbs={[{ label: ui.home, href: "/" }, { label: c.title, href: "/exemples" }]} eyebrow={c.eyebrow} title={c.title} lead={c.lead}>
        <p className="mt-6 inline-flex max-w-2xl items-start gap-2 rounded-2xl bg-alt px-4 py-3 text-sm">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
          {c.honesty}
        </p>
      </PageIntro>
      <section className="py-12 md:py-16">
        <Container>
          <CatalogueGrid groups={groups} items={items} labels={{ label: c.filters.label, all: c.filters.all, reset: c.filters.reset, empty: c.filters.empty, count: c.filters.count }} />
        </Container>
      </section>
    </>
  );
}
