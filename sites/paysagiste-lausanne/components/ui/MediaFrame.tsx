import Image from "next/image";
import type { ReactNode } from "react";
import { FallbackVisual } from "@/sites/paysagiste-lausanne/components/ui/FallbackVisual";
import { imageAvailable } from "@/sites/paysagiste-lausanne/lib/images";
import { cn } from "@/core/lib/utils";
import type { Img } from "@/sites/paysagiste-lausanne/lib/types";

type Props = {
  image: Img;
  sizes: string;
  priority?: boolean;
  /** Classes du cadre : ratio, rayon… (le cadre est `relative overflow-hidden`). */
  className?: string;
  /** Classes de l'image (ex. zoom au survol d'un parent `group`). */
  imageClassName?: string;
  /** Icône décorative pour le visuel de repli. */
  fallbackIcon?: ReactNode;
};

/** Image `next/image` si le fichier existe, sinon visuel de repli SVG. Composant serveur. */
export function MediaFrame({ image, sizes, priority, className, imageClassName, fallbackIcon }: Props) {
  return (
    <div className={cn("media-frame relative overflow-hidden bg-alt", className)}>
      {imageAvailable(image.src) ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover transition-transform duration-(--dur-slow) ease-(--ease-out)", imageClassName)}
        />
      ) : (
        <FallbackVisual>{fallbackIcon}</FallbackVisual>
      )}
    </div>
  );
}
