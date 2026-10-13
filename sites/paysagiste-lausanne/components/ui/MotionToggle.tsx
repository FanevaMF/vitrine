"use client";

import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/core/lib/utils";

type Props = { labels: { pause: string; play: string }; className?: string };

/**
 * Pause / reprise d'une animation en boucle (WCAG 2.2.2) : pose data-paused sur le conteneur
 * [data-motion-scope] le plus proche ; le CSS met alors les animations en pause.
 */
export function MotionToggle({ labels, className }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);
  function toggle() {
    const scope = ref.current?.closest<HTMLElement>("[data-motion-scope]");
    const next = !paused;
    if (scope) {
      if (next) scope.dataset.paused = "true";
      else delete scope.dataset.paused;
    }
    setPaused(next);
  }
  const Icon = paused ? Play : Pause;
  return (
    <button
      ref={ref}
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      className={cn(
        "motion-toggle js-only inline-flex size-11 items-center justify-center rounded-(--radius-pill) border border-line bg-page text-brand transition-colors duration-(--dur-fast) hover:bg-alt",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
      <span className="sr-only">{paused ? labels.play : labels.pause}</span>
    </button>
  );
}
