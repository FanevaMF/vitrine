"use client";

import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { useCallback, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { FallbackVisual } from "@/sites/plombier-lyon/components/ui/FallbackVisual";
import { cn } from "@/core/lib/utils";
import type { Img } from "@/sites/plombier-lyon/site.config";

type Props = {
  before: Img;
  after: Img;
  labels: { before: string; after: string; compare: string; hint: string };
  /** Vrai si le fichier image existe (calculé côté serveur) ; sinon visuel de repli SVG. */
  available: { before: boolean; after: boolean };
};

const KEY_STEP = 5;
const KEY_STEP_LARGE = 20;

/**
 * Comparateur avant/après glissable : événements pointeur (souris et tactile), clavier (flèches, Début/Fin),
 * poignée `role="slider"` avec `aria-valuenow`. L'indication disparaît à la première interaction.
 */
export function BeforeAfterSlider({ before, after, labels, available }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  const [dragging, setDragging] = useState(false);

  const moveTo = useCallback((clientX: number) => {
    const rect = frame.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPos(Math.round(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100))));
  }, []);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setTouched(true);
    moveTo(e.clientX);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (dragging) moveTo(e.clientX);
  }

  function endDrag(e: PointerEvent<HTMLDivElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const step = e.shiftKey ? KEY_STEP_LARGE : KEY_STEP;
    let next: number | null = null;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = pos - step;
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = pos + step;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 100;
    if (next === null) return;
    e.preventDefault();
    setTouched(true);
    setPos(Math.min(100, Math.max(0, next)));
  }

  const sizes = "(min-width: 1024px) 560px, 100vw";

  return (
    <div
      ref={frame}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className="relative aspect-[4/3] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-2xl bg-alt"
    >
      {available.after ? (
        <Image src={after.src} alt={after.alt} fill sizes={sizes} draggable={false} className="object-cover" />
      ) : (
        <FallbackVisual tone="after" />
      )}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {available.before ? (
          <Image src={before.src} alt={before.alt} fill sizes={sizes} draggable={false} className="object-cover" />
        ) : (
          <FallbackVisual tone="before" />
        )}
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">{labels.before}</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-brand px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">{labels.after}</span>

      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow" style={{ left: `${pos}%` }} aria-hidden="true" />
      <div
        role="slider"
        tabIndex={0}
        aria-label={labels.compare}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pos}
        aria-valuetext={`${labels.before} ${pos} %`}
        onKeyDown={onKeyDown}
        onFocus={() => setTouched(true)}
        className={cn(
          "absolute top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-lift",
          "transition-transform duration-(--dur-fast) ease-(--ease-out) hover:scale-105",
          dragging && "scale-110",
        )}
        style={{ left: `${pos}%` }}
      >
        <MoveHorizontal aria-hidden="true" className="size-5" />
      </div>

      <span
        aria-hidden="true"
        className={cn(
          "drag-hint js-only pointer-events-none absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full bg-brand/90 px-4 py-1.5 text-sm font-semibold text-white",
          touched && "opacity-0",
        )}
      >
        {labels.hint}
      </span>
    </div>
  );
}
