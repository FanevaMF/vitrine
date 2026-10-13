import { Card } from "@/sites/restaurant-marseille/components/ui/Card";
import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import { SectionTitle } from "@/sites/restaurant-marseille/components/ui/SectionTitle";
import type { Step } from "@/sites/restaurant-marseille/site.config";

type Props = { id: string; title: string; items: ReadonlyArray<Step>; tone?: "white" | "light" };

/** Étapes numérotées reliées par une ligne de progression qui se dessine à l'apparition. */
export function Steps({ id, title, items, tone = "white" }: Props) {
  return (
    <Section tone={tone} labelledBy={id}>
      <SectionTitle id={id} title={title} />
      <ol className="grid gap-5 md:grid-cols-3 md:gap-6">
        {items.map((s, i) => (
          <Reveal as="li" key={s.title} index={i} className="relative">
            <Card className="h-full pt-9">
              <span
                aria-hidden="true"
                className="absolute -top-0 left-6 flex size-12 -translate-y-1/2 items-center justify-center rounded-(--radius-pill) bg-brand text-lg font-display text-white shadow-soft"
              >
                {i + 1}
              </span>
              {i < items.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="line-grow absolute left-[4.5rem] top-0 hidden h-0.5 w-[calc(100%-1.5rem)] -translate-y-1/2 bg-brand-600/40 md:block"
                />
              ) : null}
              <h3 className="text-h3 font-display">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </Card>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
