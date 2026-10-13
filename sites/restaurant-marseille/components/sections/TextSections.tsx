import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import type { TextSection } from "@/sites/restaurant-marseille/site.config";

type Props = { sections: ReadonlyArray<TextSection>; updated?: string };

/** Pages légales : suite de sections titrées. */
export function TextSections({ sections, updated }: Props) {
  return (
    <Section>
      <div className="max-w-3xl space-y-8">
        {updated ? <p className="text-sm text-muted">{updated}</p> : null}
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-h3 font-display">{s.title}</h2>
            {s.paragraphs.map((p) => (
              <p key={p} className="mt-3">
                {p}
              </p>
            ))}
            {s.list ? (
              <ul className="mt-3 list-disc space-y-1 pl-6">
                {s.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>
    </Section>
  );
}
