import { TriangleAlert } from "lucide-react";
import { Container } from "@/core/components/Container";
import { PageIntro } from "@/sites/agence/components/PageIntro";
import { ui } from "@/sites/agence/content";

type Props = { title: string; path: string; draft: string; sections: readonly { title: string; lines: readonly string[] }[] };

/** Page légale du site de l'offre : base à compléter, clairement signalée ; les manques sont marqués « à compléter ». */
export function LegalPage({ title, path, draft, sections }: Props) {
  return (
    <>
      <PageIntro crumbs={[{ label: ui.home, href: "/" }, { label: title, href: path }]} title={title} />
      <section className="py-12 md:py-16">
        <Container className="max-w-3xl">
          <p role="note" className="flex items-start gap-3 rounded-2xl border border-danger/40 bg-surface p-5 font-medium">
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-danger" />
            {draft}
          </p>
          {sections.map((s) => (
            <div key={s.title} className="mt-10">
              <h2 className="text-2xl">{s.title}</h2>
              {s.lines.map((line) => (
                <p key={line} className="mt-3 text-muted">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
