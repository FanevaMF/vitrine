"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/core/lib/utils";

type Props = { labels: { pause: string; play: string; pauseShort: string; playShort: string }; variant?: "floating" | "inline"; className?: string };

const EVENT = "motion-pause-change";

/**
 * Pause / reprise de TOUTES les animations en boucle du site (WCAG 2.2.2) : pose data-paused sur <html> ; le CSS met
 * alors les animations en pause. Plusieurs boutons peuvent coexister (hero, bouton flottant) : ils restent synchronisés.
 * Masqué sans JavaScript (.js-only) et en mouvement réduit (.motion-only), où rien ne bouge.
 */
export function MotionPause({ labels, variant = "inline", className }: Props) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const sync = () => setPaused(document.documentElement.dataset.paused === "true");
    sync();
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  function toggle() {
    const html = document.documentElement;
    if (html.dataset.paused === "true") delete html.dataset.paused;
    else html.dataset.paused = "true";
    window.dispatchEvent(new Event(EVENT));
  }

  const Icon = paused ? Play : Pause;
  const floating = variant === "floating";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={paused}
      className={cn(
        "js-only motion-only min-h-11 items-center gap-2 rounded-full border-[1.5px] border-brand bg-surface px-4 text-sm font-bold text-brand transition-colors duration-(--dur-fast) hover:bg-accent-soft",
        // Bouton flottant : icône seule sur mobile, posée au-dessus de la barre d'action ; libellé complet sur ordinateur.
        floating
          ? "fixed bottom-[calc(var(--mobile-bar-h)+env(safe-area-inset-bottom)+0.75rem)] right-3 z-40 inline-flex size-11 justify-center px-0 shadow-soft lg:bottom-4 lg:right-4 lg:size-auto lg:px-4"
          : "inline-flex",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-4" />
      {floating ? <span className="sr-only lg:not-sr-only">{paused ? labels.play : labels.pause}</span> : paused ? labels.playShort : labels.pauseShort}
      {!floating ? <span className="sr-only"> — {paused ? labels.play : labels.pause}</span> : null}
    </button>
  );
}
