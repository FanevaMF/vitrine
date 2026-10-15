"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  clothId: string;
  label: string;
  /** Photo de la veste (claire, en niveaux de gris) et masque de la veste seule (blanc opaque, même cadrage). */
  photo: { src: string; mask: string };
  className?: string;
};
type Layer = { id: string; key: number; enter: boolean };

/** Mouvement réduit ou animations en pause (bouton global) : changement immédiat. */
const stillMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.hasAttribute("data-paused");

/**
 * Veste de costume qui porte l'étoffe `clothId` : sur la photo d'une veste claire, le motif CSS `.cloth-<id>` est
 * appliqué dans le masque de la veste (plis, ombres et revers de la photo conservés), sous une couche de reflets.
 * À chaque changement d'étoffe, le nouveau tissu tombe des épaules (transform seulement) ; sans JavaScript, la veste
 * s'affiche dans l'étoffe de départ.
 */
export function JacketPreview({ clothId, label, photo, className }: Props) {
  const [current, setCurrent] = useState(clothId);
  const [layers, setLayers] = useState<Layer[]>([{ id: clothId, key: 0, enter: false }]);
  const frame = useRef<HTMLDivElement>(null);

  // Tant que la photo n'est pas chargée, le tissu reste caché (sinon le motif apparaît seul) ; attribut posé sur le DOM.
  useEffect(() => {
    const el = frame.current;
    const img = el?.querySelector("img");
    if (!el || !img || (img.complete && img.naturalWidth > 0)) return;
    el.dataset.loading = "";
    const done = () => delete el.dataset.loading;
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
    return () => img.removeEventListener("load", done);
  }, []);

  // Nouvelle étoffe : un calque de plus, qui tombe sur les précédents (retirés à la fin de l'animation).
  if (clothId !== current) {
    setCurrent(clothId);
    const key = (layers.at(-1)?.key ?? 0) + 1;
    setLayers(stillMotion() ? [{ id: clothId, key, enter: false }] : [...layers, { id: clothId, key, enter: true }]);
  }

  const settle = (key: number) => setLayers((l) => l.slice(Math.max(0, l.findIndex((x) => x.key === key))));
  const sizes = "(min-width: 1024px) 18rem, 16rem";

  return (
    <div role="img" aria-label={label} className={`relative aspect-4/5 w-full ${className ?? ""}`}>
      <span aria-hidden="true" className="absolute -inset-x-2 -top-2.5 bottom-0 rounded-t-full border border-accent/30" />
      <div ref={frame} className="absolute inset-0 isolate overflow-hidden rounded-t-full shadow-deep" style={{ "--jacket-mask": `url("${photo.mask}")` } as CSSProperties}>
        <Image src={photo.src} alt="" fill sizes={sizes} className="object-cover" />
        <div className="jacket-fabric jacket-masked">
          {layers.map((l) => (
            <div key={l.key} className="jacket-layer" data-enter={l.enter || undefined} onAnimationEnd={() => settle(l.key)}>
              <span className={`cloth-${l.id}`} />
            </div>
          ))}
        </div>
        <div className="jacket-shine jacket-masked absolute inset-0">
          <Image src={photo.src} alt="" fill sizes={sizes} className="object-cover" />
        </div>
      </div>
    </div>
  );
}
