import { Container } from "@/core/components/Container";
import { CountUp } from "@/sites/plombier-lyon/components/ui/CountUp";
import { Reveal } from "@/sites/plombier-lyon/components/ui/Reveal";

type Props = { items: ReadonlyArray<{ value: string; label: string }> };

/** Chiffres clés : compteurs animés (valeur finale présente dans le HTML). */
export function TrustBadges({ items }: Props) {
  return (
    <div className="on-dark bg-brand py-10 text-white md:py-14">
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 text-center md:grid-cols-4">
          {items.map((b, i) => (
            <Reveal as="li" key={b.label} index={i} className="md:border-l md:border-white/15 md:first:border-l-0">
              <CountUp value={b.value} className="block font-heading text-4xl font-extrabold tracking-tight md:text-5xl" />
              <span className="mt-1 block text-sm text-on-dark-muted md:text-base">{b.label}</span>
            </Reveal>
          ))}
        </ul>
      </Container>
    </div>
  );
}
