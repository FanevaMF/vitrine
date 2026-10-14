import { Section } from "@/sites/tailleur-luxembourg/components/ui/Section";
import type { TextSection } from "@/sites/tailleur-luxembourg/lib/types";

type Props = { sections: ReadonlyArray<TextSection>; updated?: string; note?: string; bare?: boolean };

/** Pages légales et pages d'information : suite de sections titrées, séparées par un filet doré. */
export function TextSections({ sections, updated, note, bare }: Props) {
  const body = (
    <div className="max-w-3xl space-y-10">
      {updated ? <p className="text-sm text-muted">{updated}</p> : null}
      {sections.map((s) => (
        <section key={s.title} className="border-t border-accent/25 pt-8">
          <h2 className="text-h3">{s.title}</h2>
          {s.paragraphs.map((p) => (
            <p key={p} className="mt-3 text-muted">
              {p}
            </p>
          ))}
          {s.list ? (
            <ul className="mt-3 list-disc space-y-1 pl-6 text-muted marker:text-accent">
              {s.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
      {note ? <p className="border border-accent/40 px-5 py-4 text-sm">{note}</p> : null}
    </div>
  );
  return bare ? body : <Section className="pt-0 md:pt-0">{body}</Section>;
}
