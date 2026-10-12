import type { CSSProperties } from "react";

/**
 * Illustration animée du hero : une molaire propre qui flotte, avec des bulles qui montent et des éclats qui
 * scintillent. Décorative (aria-hidden). Animations : transform et opacity seulement,
 * en pause avec le bouton global, coupées en mouvement réduit (globals.css, « Hero dentaire »).
 */
export function ToothScene() {
  const bubbles = [
    { cx: 150, cy: 118, r: 9, d: 0 },
    { cx: 178, cy: 104, r: 6, d: 0.8 },
    { cx: 232, cy: 110, r: 8, d: 1.6 },
    { cx: 258, cy: 126, r: 5, d: 2.4 },
    { cx: 205, cy: 96, r: 7, d: 3.2 },
  ];
  const sparkles = [
    { x: 112, y: 160, s: 1, d: 0 },
    { x: 292, y: 178, s: 0.8, d: 1.1 },
    { x: 280, y: 272, s: 0.6, d: 2.2 },
    { x: 124, y: 262, s: 0.7, d: 3 },
  ];
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden="true" focusable="false">
      {/* Molaire : flotte doucement */}
      <g className="tooth-float">
        <ellipse cx="200" cy="330" rx="62" ry="10" className="fill-brand/10" />
        <path
          d="M138 140c-2-34 30-50 62-30 32-20 64-4 62 30-1 34-12 62-18 96-5 30-13 66-28 66-16 0-12-48-16-58-4 10 0 58-16 58-15 0-23-36-28-66-6-34-17-62-18-96Z"
          className="fill-surface stroke-accent"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d="M160 140c2-14 14-22 26-18" className="fill-none stroke-halo1" strokeWidth="8" strokeLinecap="round" />
      </g>

      {/* Bulles de dentifrice */}
      {bubbles.map((b) => (
        <circle key={`${b.cx}-${b.cy}`} cx={b.cx} cy={b.cy} r={b.r} className="tooth-bubble fill-surface/80 stroke-accent/40" strokeWidth="2" style={{ "--d": `${b.d}s` } as CSSProperties} />
      ))}

      {/* Éclats de propreté */}
      <g>
        {sparkles.map((s) => (
          <g key={`t-${s.x}`} transform={`translate(${s.x} ${s.y})`}>
            <path d="M0-16C2-4 4-2 16 0 4 2 2 4 0 16-2 4-4 2-16 0-4-2-2-4 0-16Z" className="tooth-sparkle fill-surface stroke-accent/50" strokeWidth="1.5" style={{ "--d": `${s.d}s`, "--s": s.s } as CSSProperties} />
          </g>
        ))}
      </g>
    </svg>
  );
}
