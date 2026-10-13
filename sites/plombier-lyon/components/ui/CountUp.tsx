"use client";

import { useEffect, useRef, useState } from "react";

type Props = { value: string; className?: string };

const NUMBER = /\d+(?:[.,]\d+)?/;

/** Lit la durée du compteur dans le jeton CSS --dur-count (ex. "1200ms"). */
function readDuration(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--dur-count").trim();
  const ms = raw.endsWith("ms") ? parseFloat(raw) : raw.endsWith("s") ? parseFloat(raw) * 1000 : NaN;
  return Number.isFinite(ms) ? ms : 1200;
}

/**
 * Compteur animé de 0 à la valeur, à l'entrée dans l'écran (une seule fois).
 * La valeur finale est dans le HTML ; sans JS ou avec reduced-motion, elle reste affichée telle quelle.
 * Ex. : "15 ans" -> anime 15 ; "4,9/5" -> anime 4,9 ; "RGE" -> affiché tel quel.
 */
export function CountUp({ value, className }: Props) {
  const match = NUMBER.exec(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const raw = match[0];
    const sep = raw.includes(",") ? "," : ".";
    const decimals = raw.includes(sep) ? raw.split(sep)[1].length : 0;
    const target = parseFloat(raw.replace(",", "."));
    const before = value.slice(0, match.index);
    const after = value.slice(match.index + raw.length);
    const format = (n: number) => `${before}${n.toFixed(decimals).replace(".", sep)}${after}`;

    let frame = 0;
    const run = () => {
      const duration = readDuration();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(format(target * eased));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      setDisplay(format(0));
      frame = requestAnimationFrame(tick);
    };

    // Hors écran : on prépare l'état de départ avant l'apparition ; dans l'écran : on lance tout de suite.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    if (el.getBoundingClientRect().top > window.innerHeight) setDisplay(format(0));
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true">
        {display}
      </span>
    </span>
  );
}
