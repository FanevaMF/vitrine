import { ArrowUpRight, Scale } from "lucide-react";
import { Reveal } from "@/sites/paysagiste-lausanne/components/ui/Reveal";

type Rule = { id: string; title: string; text: string; source: string; url: string };
type Props = { items: ReadonlyArray<Rule>; sourceLabel: string; checked: string; columns?: 2 | 3 };

/**
 * Règles locales sourcées : chaque carte cite sa source officielle (lien) ; la date de consultation est affichée.
 * Ce sont des résumés, pas un avis juridique : le texte d'introduction le précise.
 */
export function RulesList({ items, sourceLabel, checked, columns = 2 }: Props) {
  return (
    <>
      <ul className={`grid gap-5 ${columns === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`}>
        {items.map((r, i) => (
          <Reveal as="li" key={r.id} index={Math.min(i, 5)} className="flex flex-col rounded-(--radius-card) border border-line bg-surface p-6">
            <Scale aria-hidden="true" className="size-6 text-brand-600" strokeWidth={1.5} />
            <h3 className="mt-3 text-h3 font-display leading-tight">{r.title}</h3>
            <p className="mt-2 text-muted">{r.text}</p>
            <p className="mt-auto pt-4 text-sm">
              <span className="text-muted">{sourceLabel} : </span>
              <a href={r.url} className="inline-flex items-center gap-1 font-semibold text-brand-600 underline underline-offset-2 hover:text-brand">
                {r.source}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </p>
          </Reveal>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted">{checked}</p>
    </>
  );
}
