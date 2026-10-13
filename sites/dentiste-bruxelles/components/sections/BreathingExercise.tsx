"use client";

import { useEffect, useRef, useState } from "react";
import { fillTemplate } from "@/core/lib/utils";

type Labels = { start: string; stop: string; ready: string; meta: string; inhale: string; exhale: string; progress: string; done: string; stopped: string; reduced: string };

const PHASE_MS = 5000;
const BREATHS = 6;

/**
 * Exercice de respiration guidé : lancé PAR LA PERSONNE (aucune lecture automatique), arrêtable à tout moment, consigne
 * annoncée aux lecteurs d'écran (aria-live). En mouvement réduit, le cercle ne bouge pas mais les consignes défilent.
 */
export function BreathingExercise({ labels }: { labels: Labels }) {
  const [phase, setPhase] = useState(-1);
  const [status, setStatus] = useState(labels.ready);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const running = phase >= 0;

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function run(n: number) {
    if (n >= BREATHS * 2) {
      setPhase(-1);
      setStatus(labels.done);
      return;
    }
    setPhase(n);
    timer.current = setTimeout(() => run(n + 1), PHASE_MS);
  }

  function toggle() {
    if (timer.current) clearTimeout(timer.current);
    if (running) {
      setPhase(-1);
      setStatus(labels.stopped);
      return;
    }
    run(0);
  }

  const inhaling = running && phase % 2 === 0;
  const main = running ? (inhaling ? labels.inhale : labels.exhale) : status;
  const sub = running ? fillTemplate(labels.progress, { n: Math.floor(phase / 2) + 1 }) : labels.meta;

  return (
    <div>
      <div className="my-7 flex flex-wrap items-center gap-6">
        <span aria-hidden="true" className="guide-dot size-24 shrink-0 rounded-full bg-radial-[at_35%_35%] from-surface via-halo1 to-accent" data-phase={inhaling ? "in" : "out"} />
        <p aria-live="polite" className="min-w-40 font-display text-2xl font-medium">
          {main}
          <small className="block font-sans text-sm font-normal text-muted">{sub}</small>
        </p>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={running}
        className="btn-fill relative inline-flex min-h-13 items-center rounded-full bg-accent px-7 font-bold text-white shadow-float transition-transform duration-(--dur-base) ease-(--ease-out) [--fill:var(--accent-hover)] hover:-translate-y-0.5"
      >
        {running ? labels.stop : labels.start}
      </button>
      <noscript>
        <p className="mt-4 text-muted">{labels.reduced}</p>
      </noscript>
    </div>
  );
}
