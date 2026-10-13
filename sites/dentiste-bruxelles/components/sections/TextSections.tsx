import { Section } from "@/sites/dentiste-bruxelles/components/ui/Section";
import type { TextSection } from "@/sites/dentiste-bruxelles/lib/types";

type Props = { sections: ReadonlyArray<TextSection>; updated?: string; note?: string };

/** Pages légales et pages d'information : suite de sections titrées, dans une carte blanche. */
export function TextSections({ sections, updated, note }: Props) {
  return (
    <Section className="pt-0 md:pt-0">
      <div className="max-w-3xl space-y-10 rounded-(--radius-xl) bg-surface p-7 shadow-soft md:p-12">
        {updated ? <p className="text-sm text-muted">{updated}</p> : null}
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-h3">{s.title}</h2>
            {s.paragraphs.map((p) => (
              <p key={p} className="mt-3 text-muted">
                {p}
              </p>
            ))}
            {s.list ? (
              <ul className="mt-3 list-disc space-y-1 pl-6 text-muted">
                {s.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        {note ? <p className="rounded-(--radius-m) bg-accent-soft px-5 py-4 text-sm text-brand">{note}</p> : null}
      </div>
    </Section>
  );
}
