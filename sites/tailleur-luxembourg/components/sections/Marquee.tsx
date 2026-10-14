/** Bandeau défilant des pièces (décoratif : les mêmes liens existent dans la page). En pause avec le bouton global. */
export function Marquee({ items }: { items: ReadonlyArray<string> }) {
  const row = [...items, ...items];
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-accent/25 bg-alt py-5">
      <div className="marquee-track flex w-max">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-14 whitespace-nowrap px-7 font-display text-2xl italic">
            {t}
            <span className="text-xs not-italic text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
