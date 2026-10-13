import { Reveal } from "@/sites/dentiste-bruxelles/components/ui/Reveal";
import type { Faq as FaqItem } from "@/sites/dentiste-bruxelles/lib/types";

type Props = { items: ReadonlyArray<FaqItem> };

/** Accordéon natif <details> (fonctionne sans JavaScript) ; ouverture animée en CSS (globals.css). */
export function Faq({ items }: Props) {
  return (
    <div className="grid max-w-4xl gap-3">
      {items.map((f, i) => (
        <Reveal key={f.question} index={Math.min(i, 4)}>
          <details className="group rounded-(--radius-m) bg-surface shadow-card">
            <summary className="relative flex min-h-16 cursor-pointer list-none items-center py-5 pl-6 pr-16 font-display text-xl font-medium text-brand [&::-webkit-details-marker]:hidden">
              {f.question}
              <span
                aria-hidden="true"
                className="absolute right-6 top-1/2 size-3 -translate-y-[70%] rotate-45 border-b-2 border-r-2 border-accent transition-transform duration-(--dur-base) ease-(--ease-out) group-open:-translate-y-[30%] group-open:-rotate-135"
              />
            </summary>
            <p className="px-6 pb-6 text-muted">{f.answer}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
