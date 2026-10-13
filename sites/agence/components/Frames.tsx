import Image from "next/image";
import { cn } from "@/core/lib/utils";

type Shot = { src: string; alt: string };

/** Capture d'écran d'ordinateur dans une fenêtre de navigateur (barre décorative avec l'adresse de la démo). */
export function BrowserFrame({ shot, address, priority = false, sizes, className, imageClassName }: { shot: Shot; address: string; priority?: boolean; sizes: string; className?: string; imageClassName?: string }) {
  return (
    <figure className={cn("frame", className)}>
      <div className="frame-bar" aria-hidden="true">
        <span className="frame-dot" />
        <span className="frame-dot" />
        <span className="frame-dot" />
        <span className="ml-3 truncate rounded-full bg-surface px-3 py-0.5 text-[0.6875rem] text-muted">{address}</span>
      </div>
      <div className="overflow-hidden">
        <Image src={shot.src} alt={shot.alt} width={1280} height={800} sizes={sizes} priority={priority} className={cn("block h-auto w-full", imageClassName)} />
      </div>
    </figure>
  );
}

/** Capture d'écran mobile dans un téléphone stylisé. */
export function PhoneFrame({ shot, sizes, className }: { shot: Shot; sizes: string; className?: string }) {
  return (
    <figure className={cn("phone", className)}>
      <div>
        <Image src={shot.src} alt={shot.alt} width={560} height={1212} sizes={sizes} className="block h-auto w-full" />
      </div>
    </figure>
  );
}
