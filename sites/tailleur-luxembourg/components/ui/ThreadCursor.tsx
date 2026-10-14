"use client";

import { useEffect, useRef } from "react";

/**
 * Curseur « bobine » : un anneau doré qui suit la souris et grossit sur les liens. Décoratif (aria-hidden), seulement
 * avec une souris (pointer: fine) et sans mouvement réduit ; le curseur du système reste affiché.
 */
export function ThreadCursor() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      el.dataset.on = "true";
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      el.dataset.big = String(!!(e.target as Element | null)?.closest?.("a, button, summary"));
    };
    const leave = () => (el.dataset.on = "false");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <span ref={ref} aria-hidden="true" className="thread-cursor pointer-events-none fixed left-0 top-0 z-50 -ml-[17px] -mt-[17px] size-[34px] rounded-full border border-accent" />;
}
