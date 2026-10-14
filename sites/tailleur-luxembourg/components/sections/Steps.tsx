import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";

const ROMAN = ["I", "II", "III"];

/** Les trois rendez-vous en ligne : la couture dorée se trace d'un rendez-vous à l'autre à l'apparition. */
export function Steps({ items }: { items: ReadonlyArray<{ title: string; text: string; when: string }> }) {
  return (
    <Reveal as="ol" className="relative grid gap-10 md:grid-cols-3 md:gap-8">
      <span aria-hidden="true" className="steps-line absolute inset-x-0 top-[27px] hidden h-px bg-[repeating-linear-gradient(90deg,var(--accent)_0_8px,transparent_8px_14px)] md:block" />
      {items.map((s, i) => (
        <li key={s.title} className="relative">
          <span aria-hidden="true" className="relative grid size-13.5 place-items-center rounded-full border border-accent bg-page font-display text-[1.4rem] italic text-accent">
            {ROMAN[i]}
          </span>
          <h3 className="mt-5 text-[1.8rem]">{s.title}</h3>
          <p className="mt-2 text-[0.95rem] text-muted">{s.text}</p>
          <p className="mt-3 text-xs uppercase tracking-[0.24em] text-accent">{s.when}</p>
        </li>
      ))}
    </Reveal>
  );
}
