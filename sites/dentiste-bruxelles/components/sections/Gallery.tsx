import type { CSSProperties } from "react";
import { Reveal } from "@/sites/dentiste-bruxelles/components/ui/Reveal";
import { Photo } from "@/sites/dentiste-bruxelles/components/ui/Photo";
import { cn } from "@/core/lib/utils";

type Item = { src: string; alt: string; caption: string };
type Props = { items: readonly [Item, Item, Item, Item] };

/** Formes de la mosaïque : grand rectangle, arche, pilule, bande (mobile : empilées). */
const shapes = [
  "col-span-6 row-span-3 rounded-(--radius-xl) lg:col-span-3 lg:col-start-1 lg:row-span-5 lg:row-start-1",
  "col-span-6 row-span-2 rounded-t-full rounded-b-(--radius-l) sm:col-span-3 lg:col-span-2 lg:col-start-4 lg:row-span-3 lg:row-start-1",
  "col-span-6 row-span-2 mx-auto aspect-square w-full max-w-72 rounded-full sm:col-span-3 lg:col-span-1 lg:col-start-6 lg:row-span-2 lg:row-start-2 lg:aspect-auto lg:max-w-none",
  "col-span-6 row-span-2 rounded-(--radius-l) lg:col-span-3 lg:col-start-4 lg:row-span-2 lg:row-start-4",
];
const depths = ["40px", "90px", "60px", "40px"];
const sizes = ["(min-width: 1024px) 600px, 100vw", "(min-width: 1024px) 400px, 50vw", "(min-width: 1024px) 200px, 50vw", "(min-width: 1024px) 600px, 100vw"];

/** Mosaïque « Le cabinet » : photos qui se dévoilent puis glissent en parallaxe à des vitesses différentes (CSS natif). */
export function Gallery({ items }: Props) {
  return (
    <div className="grid auto-rows-[120px] grid-cols-6 gap-4.5 lg:auto-rows-[110px]">
      {items.map((it, i) => (
        <Reveal as="figure" key={it.src} variant="img" className={cn("relative overflow-hidden bg-accent-soft", shapes[i])}>
          <span className="reveal-img-inner absolute inset-0">
            <span className="parallax absolute inset-0" style={{ "--depth": depths[i] } as CSSProperties}>
              <Photo src={it.src} alt={it.alt} sizes={sizes[i]} />
            </span>
          </span>
          {it.caption ? <figcaption className="absolute bottom-3.5 left-3.5 rounded-full bg-surface/90 px-3 py-1 text-[0.8rem] font-bold backdrop-blur-sm">{it.caption}</figcaption> : null}
        </Reveal>
      ))}
    </div>
  );
}
