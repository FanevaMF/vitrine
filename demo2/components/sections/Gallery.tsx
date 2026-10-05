import { Camera } from "lucide-react";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";
import type { GalleryItem } from "@/site.config";

type Props = { id: string; title: string; kicker?: string; subtitle?: string; items: ReadonlyArray<GalleryItem> };

/** Galerie en grille (bento) : pas de carrousel, toutes les images sont visibles et décrites. */
export function Gallery({ id, title, subtitle, kicker, items }: Props) {
  return (
    <Section labelledBy={id}>
      <SectionTitle id={id} title={title} subtitle={subtitle} kicker={kicker} />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {items.map((item, i) => (
          <Reveal as="li" key={item.src} index={Math.min(i, 4)} className={cn(item.wide && "col-span-2")}>
            <figure>
              <MediaFrame
                image={item}
                sizes={item.wide ? "(min-width: 768px) 600px, 100vw" : "(min-width: 768px) 300px, 50vw"}
                className={cn("rounded-(--radius-card) shadow-soft", item.wide ? "aspect-[16/9]" : "aspect-square md:aspect-[4/5]")}
                fallbackIcon={<Camera strokeWidth={1.25} />}
              />
              {item.caption ? <figcaption className="mt-2 text-sm text-muted">{item.caption}</figcaption> : null}
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
