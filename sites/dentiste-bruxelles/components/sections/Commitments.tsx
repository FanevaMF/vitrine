import { Hand, MessageCircle, Timer } from "lucide-react";
import { Reveal } from "@/sites/dentiste-bruxelles/components/ui/Reveal";

type Props = { items: ReadonlyArray<{ title: string; text: string }> };

const icons = [MessageCircle, Hand, Timer];

/** Trois engagements contre l'appréhension : cartes qui apparaissent en cascade et se soulèvent au survol. */
export function Commitments({ items }: Props) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {items.map((it, i) => {
        const Icon = icons[i % icons.length];
        return (
          <Reveal as="li" key={it.title} index={i} className="rounded-(--radius-l) bg-surface p-8 shadow-soft transition-transform duration-(--dur-base) ease-(--ease-out) hover:-translate-y-1.5 md:p-9">
            <span aria-hidden="true" className="mb-6 grid size-14 place-items-center rounded-full bg-radial-[at_35%_35%] from-surface to-halo1">
              <Icon className="size-6 text-accent" />
            </span>
            <h3 className="text-h3">{it.title}</h3>
            <p className="mt-2.5 text-muted">{it.text}</p>
          </Reveal>
        );
      })}
    </ul>
  );
}
