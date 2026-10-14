import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/sites/tailleur-luxembourg/components/ui/Photo";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";
import { cn } from "@/core/lib/utils";

export type CollectionItem = {
  id: string;
  href: string;
  number: string;
  name: string;
  summary: string;
  image: { src: string; alt: string; focus?: string };
  price: { label: string; value: string };
  size: "tall" | "wide" | "small";
};

const spans = { tall: "md:col-span-3 md:row-span-2", wide: "md:col-span-3", small: "md:col-span-2" } as const;

/**
 * La collection en bento : photo qui dézoome à l'apparition, zoom et reflet doré au survol, description qui apparaît
 * (toujours visible sur écran tactile). Toute la carte est un lien vers la fiche de la pièce.
 */
export function Collection({ items }: { items: ReadonlyArray<CollectionItem> }) {
  return (
    <ul className="grid gap-4 md:auto-rows-[17rem] md:grid-cols-6">
      {items.map((p, i) => (
        <li key={p.id} className={cn("min-h-[24rem] md:min-h-0", spans[p.size])}>
          <Reveal variant="img" index={i % 3} className="h-full">
            <Link href={p.href} className="prod group relative block h-full overflow-hidden bg-alt">
              <span className="reveal-img-inner absolute inset-0">
                <span className="prod-img absolute inset-0">
                  <Photo src={p.image.src} alt={p.image.alt} position={p.image.focus} sizes={p.size === "small" ? "(min-width: 768px) 30vw, 100vw" : "(min-width: 768px) 46vw, 100vw"} />
                </span>
              </span>
              <span aria-hidden="true" className="absolute inset-0 z-[1] bg-linear-to-b from-transparent from-35% to-night/95" />
              <span aria-hidden="true" className="prod-sheen absolute inset-0 z-[1]" />
              <span className="absolute inset-x-0 bottom-0 z-[2] p-6 md:p-7">
                <span className="block text-[0.6875rem] uppercase tracking-[0.3em] text-accent">{p.number}</span>
                <span className="mt-1.5 block font-display text-[clamp(1.8rem,1.4rem+1.4vw,2.6rem)] leading-tight text-ink">{p.name}</span>
                {p.size !== "small" ? <span className="prod-more mt-1.5 block max-w-md text-sm text-muted">{p.summary}</span> : null}
                <span className="mt-3 flex items-baseline justify-between gap-3 border-t border-accent/30 pt-3 text-[0.8125rem] text-muted">
                  <span>{p.price.label}</span>
                  <span className="font-display text-lg text-ink">{p.price.value}</span>
                  <ArrowRight aria-hidden="true" className="prod-arrow size-4 text-accent" />
                </span>
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
