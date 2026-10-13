"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/core/lib/utils";

type Props = {
  as?: ElementType;
  className?: string;
  /** Rang dans une liste : décalage = rang x --stagger. */
  index?: number;
  children: ReactNode;
};

/**
 * Révélation au scroll (fondu + montée), une seule fois.
 * Le contenu est visible dans le HTML : l'état caché n'existe en CSS que si les scripts sont actifs
 * et si le mouvement n'est pas réduit (voir `.reveal` dans globals.css).
 */
export function Reveal({ as: Tag = "div", className, index = 0, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.visible = "true";
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.visible = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={cn("reveal", className)} style={{ "--reveal-index": index } as CSSProperties}>
      {children}
    </Tag>
  );
}
