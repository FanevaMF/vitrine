import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MediaFrame } from "@/sites/paysagiste-lausanne/components/ui/MediaFrame";
import { Reveal } from "@/sites/paysagiste-lausanne/components/ui/Reveal";
import type { Img } from "@/sites/paysagiste-lausanne/lib/types";

type Case = { id: string; href: string; title: string; place: string; image: Img; challenge: string; solution: string; facts: string[] };
type Props = { items: ReadonlyArray<Case>; labels: { challenge: string; solution: string; view: string }; exampleTag: string };

/**
 * Réalisations en « études de cas » : une grande rangée par projet, photo et texte en alternance, numéro géant,
 * défi et intervention côte à côte. Volontairement différent des grilles de cartes (accueil, prestations).
 */
export function CaseStudies({ items, labels, exampleTag }: Props) {
  return (
    <ol className="space-y-20 md:space-y-28">
      {items.map((p, i) => {
        const flip = i % 2 === 1;
        return (
          <Reveal as="li" key={p.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className={`relative lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
              <MediaFrame image={p.image} sizes="(min-width:1024px) 44rem, 92vw" className={`aspect-[4/3] ${flip ? "rounded-[var(--radius-media)_9rem_var(--radius-media)_var(--radius-media)]" : "rounded-[9rem_var(--radius-media)_var(--radius-media)_var(--radius-media)]"}`} />
              <span className="absolute left-4 top-4 rounded-(--radius-pill) bg-page px-3 py-1 text-xs font-semibold text-brand">{exampleTag}</span>
            </div>
            <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
              <p aria-hidden="true" className="font-display text-[clamp(4rem,9vw,7rem)] leading-none text-brand-600/25">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="eyebrow mt-2 text-brand-600">{p.place}</p>
              <h2 className="mt-2 text-h2 font-display leading-tight">{p.title}</h2>
              <dl className="mt-6 space-y-4 border-l-2 border-brand-600/40 pl-5">
                <div>
                  <dt className="eyebrow text-muted">{labels.challenge}</dt>
                  <dd className="mt-1">{p.challenge}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-muted">{labels.solution}</dt>
                  <dd className="mt-1">{p.solution}</dd>
                </div>
              </dl>
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.facts.map((f) => (
                  <li key={f} className="rounded-(--radius-pill) bg-alt px-4 py-1.5 text-sm font-semibold tabular-nums text-brand">
                    {f}
                  </li>
                ))}
              </ul>
              <Link href={p.href} className="group mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-brand underline decoration-2 underline-offset-4">
                {labels.view}
                <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-(--dur-fast) group-hover:translate-x-1" />
                <span className="sr-only"> : {p.title}</span>
              </Link>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
