import type { ReactNode } from "react";
import { Photo } from "@/sites/tailleur-luxembourg/components/ui/Photo";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";

type Img = { src: string; alt: string; position?: string };
type Props = { columns: [ReadonlyArray<Img>, ReadonlyArray<Img>]; children: ReactNode };

/**
 * Lookbook en trois colonnes : deux colonnes de photos qui glissent en sens inverse au défilement (parallaxe en CSS
 * natif, `animation-timeline: view()` ; immobile si non pris en charge ou en mouvement réduit), le texte au centre.
 */
export function Lookbook({ columns, children }: Props) {
  const col = (imgs: ReadonlyArray<Img>, cls: string, offset: string) => (
    <div className={`${cls} grid gap-4 ${offset}`}>
      {imgs.map((img, i) => (
        <Reveal key={img.src} variant="img" index={i} className="relative aspect-3/4 overflow-hidden bg-alt">
          <span className="reveal-img-inner absolute inset-0">
            <Photo src={img.src} alt={img.alt} position={img.position} sizes="(min-width: 1024px) 30vw, 50vw" />
          </span>
        </Reveal>
      ))}
    </div>
  );
  return (
    <div className="grid grid-cols-2 items-start gap-4 lg:grid-cols-[1fr_1.1fr_1fr] lg:gap-7">
      <div className="col-span-2 pb-6 text-center lg:sticky lg:top-44 lg:order-2 lg:col-span-1 lg:py-16">{children}</div>
      <div className="lg:order-1">{col(columns[0], "parallax-up", "")}</div>
      <div className="lg:order-3">{col(columns[1], "parallax-down", "mt-20")}</div>
    </div>
  );
}
