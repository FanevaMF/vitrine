import { Photo } from "@/sites/tailleur-luxembourg/components/ui/Photo";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";

const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii"];

/** Carte de la bande des détails : photo verticale qui se dévoile, numéro romain doré, titre et texte. */
export function DetailCard({ index, title, text, image }: { index: number; title: string; text: string; image: { src: string; alt: string } }) {
  return (
    <Reveal as="article" variant="img" index={index} className="w-[min(78vw,22.5rem)] shrink-0 snap-start">
      <div className="relative aspect-3/4 overflow-hidden bg-alt">
        <span className="reveal-img-inner absolute inset-0">
          <span className="zoom-hover absolute inset-0">
            <Photo src={image.src} alt={image.alt} sizes="(min-width: 768px) 360px, 78vw" />
          </span>
        </span>
        <span aria-hidden="true" className="absolute left-4 top-3 z-[1] font-display text-2xl italic text-accent [text-shadow:0_2px_10px_rgb(0_0_0/0.7)]">
          {ROMAN[index]}
        </span>
      </div>
      <h3 className="mt-4 text-[1.5rem]">{title}</h3>
      <p className="mt-1 text-sm text-muted">{text}</p>
    </Reveal>
  );
}
