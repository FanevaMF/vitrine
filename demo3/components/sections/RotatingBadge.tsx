"use client";

import { useState } from "react";

type Props = { text: string; pause: string; play: string; className?: string };

/** Pastille ronde au texte circulaire qui tourne lentement ; bouton pause (WCAG 2.2.2). Masquée si mouvement réduit. */
export function RotatingBadge({ text, pause, play, className }: Props) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`rot-badge on-dark ${className ?? ""}`} data-paused={paused ? "true" : undefined}>
      <svg aria-hidden="true" focusable="false" viewBox="0 0 120 120" className="size-full">
        <defs>
          <path id="rot-circle" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="var(--brand)" />
        <text fontSize="10.5" fontWeight="600" fill="var(--accent-on-dark)">
          {/* textLength répartit le texte sur tout le cercle (276 = circonférence) : jamais de chevauchement, quelle que soit la langue. */}
          <textPath href="#rot-circle" textLength="270" lengthAdjust="spacing">{text.toUpperCase()}</textPath>
        </text>
      </svg>
      <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} className="rot-badge-btn">
        <span className="sr-only">{paused ? play : pause}</span>
        <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
      </button>
    </div>
  );
}
