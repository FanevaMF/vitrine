import { Card } from "@/sites/restaurant-marseille/components/ui/Card";
import { IconPill } from "@/sites/restaurant-marseille/components/ui/IconPill";
import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import { SectionTitle } from "@/sites/restaurant-marseille/components/ui/SectionTitle";
import { resolveCommitmentIcon } from "@/sites/restaurant-marseille/lib/icons";

type Props = { id: string; title: string; items: ReadonlyArray<{ icon: string; title: string; text: string }> };

export function Commitments({ id, title, items }: Props) {
  return (
    <Section tone="light" labelledBy={id}>
      <SectionTitle id={id} title={title} />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {items.map((c, i) => (
          <Reveal as="li" key={c.title} index={i}>
            <Card interactive className="relative h-full overflow-hidden">
              <span aria-hidden="true" className="absolute right-4 top-2 text-6xl font-display text-accent-soft select-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <IconPill icon={resolveCommitmentIcon(c.icon)} className="relative" />
              <h3 className="relative mt-5 text-h3 font-display">{c.title}</h3>
              <p className="relative mt-2 text-muted">{c.text}</p>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
