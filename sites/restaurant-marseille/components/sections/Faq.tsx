import { Plus } from "lucide-react";
import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import { SectionTitle } from "@/sites/restaurant-marseille/components/ui/SectionTitle";
import type { Faq as FaqItem } from "@/sites/restaurant-marseille/site.config";

type Props = { id: string; title: string; kicker?: string; subtitle?: string; items: ReadonlyArray<FaqItem>; headingLevel?: "h2" };

/** Accordéon natif <details> (fonctionne sans JavaScript) ; ouverture animée en CSS (voir globals.css). */
export function Faq({ id, title, subtitle, kicker, items }: Props) {
  return (
    <Section labelledBy={id}>
      <SectionTitle id={id} title={title} subtitle={subtitle} kicker={kicker} />
      <div className="max-w-3xl space-y-3">
        {items.map((f, i) => (
          <Reveal key={f.question} index={Math.min(i, 4)}>
            <details className="group rounded-(--radius-card) border border-line bg-surface shadow-soft open:border-brand-600/40">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-(--radius-card) px-5 py-4 font-semibold text-brand marker:hidden [&::-webkit-details-marker]:hidden">
                {f.question}
                <span aria-hidden="true" className="inline-flex size-8 shrink-0 items-center justify-center rounded-(--radius-pill) bg-accent-soft text-brand-600 transition-transform duration-(--dur-base) ease-(--ease-out) group-open:rotate-45">
                  <Plus className="size-5" strokeWidth={2} />
                </span>
              </summary>
              <p className="px-5 pb-5 text-muted">{f.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
