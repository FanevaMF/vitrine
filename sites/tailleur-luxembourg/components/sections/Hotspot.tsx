"use client";

import { useId, useState, type CSSProperties } from "react";

type Props = { x: string; y: string; index: number; side?: "left" | "right"; label: string; title: string; text: string };

/**
 * Point d'intérêt sur la photo du hero : pastille dorée qui pulse ; la fiche s'ouvre au survol, au focus, ou au toucher
 * (bouton bascule, utile sur mobile). Le texte reste dans le HTML pour les lecteurs d'écran.
 */
export function Hotspot({ x, y, index, side = "right", label, title, text }: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="hotspot absolute z-10" data-side={side} data-open={open} style={{ left: x, top: y, "--i": index, "--d": `${index * 0.6}s` } as CSSProperties}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setOpen(false)}
        className="ping relative -ml-4 -mt-4 grid size-8 place-items-center rounded-full bg-accent font-semibold text-night shadow-card before:absolute before:-inset-2 before:rounded-full before:border before:border-accent before:content-['']"
      >
        <span aria-hidden="true" className={`text-lg leading-none transition-transform duration-(--dur-base) ${open ? "rotate-45" : ""}`}>
          +
        </span>
      </button>
      <span id={id} className={`hotspot-tip absolute top-[-1.25rem] w-48 sm:w-56 border border-accent/30 bg-page/95 px-4 py-3 text-[0.8125rem] leading-snug text-muted ${side === "left" ? "right-6" : "left-6"}`}>
        <b className="mb-0.5 block font-display text-[1.05rem] font-normal text-ink">{title}</b>
        {text}
      </span>
    </div>
  );
}
