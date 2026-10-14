import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";
import type { Faq as FaqItem } from "@/sites/tailleur-luxembourg/lib/types";

type Props = { items: ReadonlyArray<FaqItem> };

/** Accordéon natif <details> (fonctionne sans JavaScript) ; ouverture animée en CSS (site.css). */
export function Faq({ items }: Props) {
  return (
    <div className="max-w-4xl border-t border-accent/30">
      {items.map((f, i) => (
        <Reveal key={f.question} index={Math.min(i, 4)}>
          <details className="group border-b border-accent/30">
            <summary className="relative flex min-h-18 cursor-pointer list-none items-center py-6 pr-14 font-display text-[1.45rem] leading-snug [&::-webkit-details-marker]:hidden">
              {f.question}
              <span aria-hidden="true" className="absolute right-2 top-1/2 size-6 -translate-y-1/2">
                <span className="absolute inset-x-0 top-1/2 h-px bg-accent" />
                <span className="absolute inset-y-0 left-1/2 w-px bg-accent transition-transform duration-(--dur-base) ease-(--ease-out) group-open:rotate-90 group-open:scale-y-0" />
              </span>
            </summary>
            <p className="max-w-3xl pb-7 text-muted">{f.answer}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
