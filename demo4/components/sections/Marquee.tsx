type Props = { items: ReadonlyArray<string> };

/**
 * Bandeau défilant (décoratif, aria-hidden : les mêmes phrases figurent ailleurs dans la page). La liste est doublée
 * pour une boucle continue ; en pause avec le bouton global, immobile en mouvement réduit.
 */
export function Marquee({ items }: Props) {
  const all = [...items, ...items];
  return (
    <div aria-hidden="true" className="overflow-hidden bg-brand py-5 text-page">
      <div className="marquee-track flex w-max">
        {all.map((t, i) => (
          <span key={`${t}-${i}`} className="flex items-center gap-14 whitespace-nowrap px-7 font-display text-[clamp(1.4rem,1rem+1.6vw,2.2rem)] tracking-[-0.02em]">
            {t}
            <i className="size-3.5 rounded-full bg-radial-[at_35%_35%] from-surface via-halo1 to-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
