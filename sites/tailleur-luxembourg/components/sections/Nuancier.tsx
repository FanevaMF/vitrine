"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { JacketPreview } from "@/sites/tailleur-luxembourg/components/sections/JacketPreview";

/** `jacket` : texte alternatif de la veste habillée de cette étoffe. */
export type ClothCard = { id: string; name: string; season: string; text: string; use: string; origin: string; weight: string; angle: number; jacket: string };
type Props = {
  items: ReadonlyArray<ClothCard>;
  defaultId: string;
  groupLabel: string;
  labels: { weight: string; use: string; origin: string };
  link: { label: string; href: string };
  /** Photo de la veste du nuancier et masque de la veste seule. */
  jacket: { src: string; mask: string };
};

/**
 * « Le nuancier, à toucher du doigt » (bloc conservé de la maquette A) : les échantillons s'ouvrent en éventail à
 * l'apparition ; choisir un échantillon (bouton bascule) habille la veste de cette étoffe (le tissu tombe des épaules)
 * et remplace la fiche à côté (annoncée aux lecteurs d'écran).
 */
export function Nuancier({ items, defaultId, groupLabel, labels, link, jacket }: Props) {
  const [active, setActive] = useState(defaultId);
  const [shown, setShown] = useState(defaultId);
  const [swapping, setSwapping] = useState(false);
  const fan = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // L'éventail s'ouvre à l'apparition (attribut posé directement sur le DOM : rien à re-rendre).
  useEffect(() => {
    const el = fan.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.open = "true";
      return;
    }
    const io = new IntersectionObserver(
      (e) => {
        if (e.some((x) => x.isIntersecting)) {
          el.dataset.open = "true";
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  /** Choix d'un échantillon : la fiche s'efface, change, puis réapparaît. */
  function choose(id: string) {
    if (id === active) return;
    setActive(id);
    setSwapping(true);
    clearTimeout(timer.current);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = setTimeout(
      () => {
        setShown(id);
        setSwapping(false);
      },
      reduce ? 0 : 300,
    );
  }

  const d = items.find((i) => i.id === shown) ?? items[0];
  const worn = items.find((i) => i.id === active) ?? items[0];
  return (
    <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">
      <div ref={fan} role="group" aria-label={groupLabel} className="fan relative mx-auto h-[27.5rem] w-full max-w-[38rem] before:absolute before:inset-x-[10%] before:bottom-0 before:top-[10%] before:rounded-full before:bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_16%,transparent),transparent)] before:content-['']">
        {items.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === active}
            onClick={() => choose(c.id)}
            style={{ "--a": `${c.angle}deg` } as CSSProperties}
            className={`fan-card cloth-${c.id} absolute bottom-5 left-[calc(50%-4.375rem)] h-[21.25rem] w-35 cursor-pointer overflow-hidden rounded-t-[4px] text-left shadow-[0_34px_44px_-26px_rgb(0_0_0/0.85)] before:absolute before:inset-0 before:bg-[linear-gradient(160deg,rgb(255_255_255/0.18),transparent_40%)] before:content-[''] aria-pressed:z-[5] aria-pressed:shadow-[0_0_0_2px_var(--accent),0_40px_50px_-26px_rgb(0_0_0/0.9)] focus-visible:z-[6]`}
          >
            <span className="absolute inset-x-0 bottom-0 border-t border-accent/40 bg-page/95 p-3 text-xs tracking-[0.06em] text-muted">
              <b className="block font-display text-[1.05rem] font-normal tracking-normal text-ink">{c.name}</b>
              {c.season}
            </span>
          </button>
        ))}
        <span aria-hidden="true" className="absolute bottom-[8%] left-1/2 z-[7] -ml-[5px] size-2.5 rounded-full bg-accent shadow-[0_0_0_3px_var(--bg-alt),0_0_14px_var(--accent)]" />
      </div>
      <div className="grid items-center gap-x-10 gap-y-8 sm:grid-cols-[minmax(0,14rem)_1fr] lg:grid-cols-1">
        <JacketPreview clothId={worn.id} label={worn.jacket} photo={jacket} className="mx-auto max-w-[16rem] lg:max-w-[18rem]" />
        <div className="border-t border-accent/30 pt-7">
          <div aria-live="polite" data-swapping={swapping} className="fan-detail">
            <p className="kicker">{d.season}</p>
            <h3 className="mt-3 text-[2.6rem] leading-tight">{d.name}</h3>
            <p className="mt-3 text-muted">{d.text}</p>
            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 text-[0.95rem]">
              <dt className="pt-0.5 text-xs uppercase tracking-[0.12em] text-muted">{labels.weight}</dt>
              <dd>{d.weight}</dd>
              <dt className="pt-0.5 text-xs uppercase tracking-[0.12em] text-muted">{labels.use}</dt>
              <dd>{d.use}</dd>
              <dt className="pt-0.5 text-xs uppercase tracking-[0.12em] text-muted">{labels.origin}</dt>
              <dd>{d.origin}</dd>
            </dl>
          </div>
          <p className="mt-8">
            <Link href={link.href} className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-[6px]">
              {link.label} →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
