"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/core/lib/utils";

type Props = {
  as?: ElementType;
  id?: string;
  className?: string;
  /** Rang dans une liste : décalage = rang x --stagger. */
  index?: number;
  /** "up" : fondu + montée · "img" : le cadre monte et l'image (.reveal-img-inner) dézoome. */
  variant?: "up" | "img";
  children: ReactNode;
};

/**
 * Révélation au défilement, une seule fois. Le contenu est visible dans le HTML : l'état caché n'existe en CSS que si
 * les scripts sont actifs et si le mouvement n'est pas réduit (voir `.reveal` dans site.css).
 */
export function Reveal({ as: Tag = "div", id, className, index = 0, variant = "up", children }: Props) {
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
    <Tag ref={ref} id={id} className={cn(variant === "img" ? "reveal-img" : "reveal", className)} style={{ "--reveal-index": index } as CSSProperties}>
      {children}
    </Tag>
  );
}
