import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrowserFrame } from "@/sites/agence/components/Frames";
import { Swatches } from "@/sites/agence/components/Swatches";
import { countryNames, featureNames, type CatalogueEntry } from "@/sites/agence/catalogue";
import { catalogueIndex, ui } from "@/sites/agence/content";

/** Carte d'une démo : capture dans son cadre, métier et lieu, langues, fonctionnalités, nuancier. Toute la carte est cliquable. */
export function DemoCard({ entry, headingLevel = "h3" }: { entry: CatalogueEntry; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="demo-card relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-surface ring-1 ring-line">
      <div className="bg-alt px-5 pt-5 sm:px-7 sm:pt-7">
        <BrowserFrame
          shot={{ src: entry.captures.desktop, alt: "" }}
          address={entry.demoHref}
          sizes="(min-width: 1200px) 540px, (min-width: 768px) 45vw, 92vw"
          className="rounded-b-none shadow-none"
          imageClassName="demo-shot origin-top"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <p className="eyebrow">
          {entry.trade} · {entry.city} · {countryNames[entry.country]}
        </p>
        <Heading className="text-2xl sm:text-[1.75rem]">
          <Link href={`/exemples/${entry.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {entry.name}
          </Link>
        </Heading>
        <p className="text-muted">{entry.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-2 text-sm" aria-label={catalogueIndex.card.languages}>
          <li className="rounded-full bg-ink px-3 py-1 font-semibold text-white">{entry.locales.map((l) => l.toUpperCase()).join(" · ")}</li>
          {entry.features.map((f) => (
            <li key={f} className="rounded-full bg-alt px-3 py-1 font-medium">
              {featureNames[f]}
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
          <div className="flex items-center gap-3 text-sm text-muted">
            <Swatches colors={entry.palette} />
            <span>
              {catalogueIndex.card.concept} « {entry.concept} »
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent" aria-hidden="true">
            {catalogueIndex.card.open}
            <ArrowRight className="arrow size-4" strokeWidth={2.25} />
          </span>
        </div>
        <p className="sr-only">{ui.demoBadge}</p>
      </div>
    </article>
  );
}
