import Image from "next/image";
import { imageAvailable } from "@/sites/dentiste-bruxelles/lib/images";
import { cn } from "@/core/lib/utils";

type Props = { src: string; alt: string; sizes: string; className?: string; priority?: boolean };

/**
 * Photo qui remplit son cadre (le parent doit être positionné et avoir une taille). Si le fichier manque, un dégradé
 * de la palette prend sa place : jamais d'image cassée.
 */
export function Photo({ src, alt, sizes, className, priority }: Props) {
  if (!imageAvailable(src)) {
    return <span role={alt ? "img" : undefined} aria-label={alt || undefined} className={cn("absolute inset-0 bg-linear-135 from-accent-soft to-halo2", className)} />;
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", className)} />;
}
