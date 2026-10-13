import { Card } from "@/sites/plombier-lyon/components/ui/Card";
import { IconPill } from "@/sites/plombier-lyon/components/ui/IconPill";
import { Reveal } from "@/sites/plombier-lyon/components/ui/Reveal";
import { Section } from "@/sites/plombier-lyon/components/ui/Section";
import { SectionTitle } from "@/sites/plombier-lyon/components/ui/SectionTitle";
import { resolveCommitmentIcon } from "@/sites/plombier-lyon/lib/icons";

type Props = { id: string; title: string; items: ReadonlyArray<{ icon: string; title: string; text: string }> };

export function Commitments({ id, title, items }: Props) {
  return (
    <Section tone="light" labelledBy={id}>
      <SectionTitle id={id} title={title} />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {items.map((c, i) => (
          <Reveal as="li" key={c.title} index={i}>
            <Card interactive className="relative h-full overflow-hidden">
              <span aria-hidden="true" className="absolute right-4 top-2 font-heading text-6xl font-extrabold text-accent-soft select-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <IconPill icon={resolveCommitmentIcon(c.icon)} className="relative" />
              <h3 className="relative mt-5 text-h3 font-bold">{c.title}</h3>
              <p className="relative mt-2 text-muted">{c.text}</p>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
