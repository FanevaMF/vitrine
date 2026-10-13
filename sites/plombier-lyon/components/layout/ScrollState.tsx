"use client";

import { useEffect } from "react";

/** Pose `data-scrolled` sur <html> au-delà du seuil (px) ; le CSS réagit (en-tête réduit). */
export function ScrollState({ threshold }: { threshold: number }) {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (window.scrollY > threshold) root.setAttribute("data-scrolled", "");
      else root.removeAttribute("data-scrolled");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      root.removeAttribute("data-scrolled");
    };
  }, [threshold]);
  return null;
}
