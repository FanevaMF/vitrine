import { MotionToggle } from "@/sites/restaurant-marseille/components/ui/MotionToggle";

type Props = { items: ReadonlyArray<string>; label: string; motionLabels: { pause: string; play: string } };

/**
 * Bandeau défilant (motion design). Le texte est lu une seule fois par les lecteurs d'écran ;
 * la copie qui assure la boucle est masquée. Sans animation (mouvement réduit), le bandeau reste statique.
 */
export function Marquee({ items, label, motionLabels }: Props) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="marquee-row flex shrink-0 items-center gap-10 pr-10">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-3xl italic md:text-5xl">{item}</span>
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-current opacity-60" />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label={label} data-motion-scope className="marquee relative overflow-hidden border-y border-line py-6 text-brand md:py-8">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
      <MotionToggle labels={motionLabels} className="absolute right-3 top-1/2 -translate-y-1/2" />
    </section>
  );
}
