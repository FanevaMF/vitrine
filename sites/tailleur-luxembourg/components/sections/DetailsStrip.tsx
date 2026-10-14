"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = { label: string; prev: string; next: string; head: ReactNode; children: ReactNode };

/**
 * Bande horizontale des détails : défilement au doigt (scroll-snap), au clavier (zone focalisable) ou avec les flèches ;
 * barre de progression dorée. Sans JavaScript, la bande défile normalement (les flèches sont masquées).
 */
export function DetailsStrip({ label, prev, next, head, children }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      bar.current?.style.setProperty("--p", String(max > 0 ? 0.2 + (0.8 * el.scrollLeft) / max : 1));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + 18), behavior: smooth ? "smooth" : "auto" });
  };

  const round = "grid size-13 place-items-center rounded-full border border-accent/40 text-ink transition-colors duration-(--dur-base) hover:border-accent hover:bg-accent/10";
  return (
    <>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
      {head}
      <div className="js-only flex items-center gap-4">
        <button type="button" onClick={() => step(-1)} className={round}>
          <span className="sr-only">{prev}</span>
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <span aria-hidden="true" className="relative h-px w-36 overflow-hidden bg-accent/25">
          <span ref={bar} className="strip-progress absolute inset-0 bg-accent" style={{ "--p": 0.2 } as CSSProperties} />
        </span>
        <button type="button" onClick={() => step(1)} className={round}>
          <span className="sr-only">{next}</span>
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
      </div>
      <div
        ref={track}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-[18px] overflow-x-auto px-4 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6"
      >
        {children}
      </div>
    </>
  );
}
