import type { ReactNode } from "react";
import { Reveal } from "@/sites/dentiste-bruxelles/components/ui/Reveal";
import { Photo } from "@/sites/dentiste-bruxelles/components/ui/Photo";
import { cn } from "@/core/lib/utils";

type Props = { image: { src: string; alt: string }; children: ReactNode; align?: "start" | "end"; className?: string };

/**
 * Grande photo arrondie qui dézoome au défilement (CSS natif), avec une carte blanche posée dessus.
 * Utilisée pour l'exercice de respiration (lavande) et l'accès (Cinquantenaire).
 */
export function PhotoPanel({ image, children, align = "start", className }: Props) {
  return (
    <Reveal variant="img" className={cn("relative grid min-h-[34rem] overflow-hidden rounded-(--radius-xl) bg-alt", align === "end" ? "items-end" : "items-center", className)}>
      <span className="reveal-img-inner absolute inset-0">
        <span className="zoom-out absolute inset-0">
          <Photo src={image.src} alt={image.alt} sizes="(min-width: 1240px) 1200px, 100vw" />
        </span>
      </span>
      <div className={cn("relative m-4 max-w-xl rounded-(--radius-l) bg-surface/95 p-7 shadow-soft backdrop-blur-md md:m-12 md:p-10", align === "end" && "md:ml-auto")}>{children}</div>
    </Reveal>
  );
}
