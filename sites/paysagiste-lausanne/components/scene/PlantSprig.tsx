/**
 * Brin de sauge des prés qui pousse en boucle (cycle de 10 s) : la tige monte, les feuilles s'ouvrent par paires, l'épi
 * fleurit, le tout se balance doucement, puis s'efface et repousse. Seulement transform et opacity (voir .plant dans
 * globals.css). Chaque élément animé est enveloppé dans un <g> positionné : l'animation CSS ne remplace donc jamais la
 * position SVG (c'était le défaut de la première version). Mouvement réduit : dessin complet et immobile.
 * Pause : bouton de la pastille du hero (attribut data-paused sur la planche).
 */
const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** Feuille de sauge : ovale pointu, nervure centrale. */
function Leaf({ x, y, angle, delay, size = 1 }: { x: number; y: number; angle: number; delay: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
      <g className="pop" style={d(delay)}>
        <path d="M0 0C6-8 22-10 32-2C22 6 6 6 0 0Z" fill="var(--plant-leaf)" />
        <path d="M2 -0.5C10-2 20-2.5 29-2" fill="none" stroke="var(--plant-vein)" strokeWidth="1" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Fleur de l'épi : deux lèvres arrondies. */
function Bloom({ x, y, r, delay }: { x: number; y: number; r: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="pop pop-center" style={d(delay)}>
        <ellipse cx="0" cy="0" rx={r} ry={r * 0.8} fill="var(--plant-bloom)" />
        <ellipse cx={r * 0.55} cy={r * 0.5} rx={r * 0.55} ry={r * 0.4} fill="var(--plant-bloom-light)" />
      </g>
    </g>
  );
}

export function PlantSprig({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 120 230" className={`plant ${className ?? ""}`} fill="none" overflow="visible">
      <g className="sway">
        <path className="grow" style={d(0)} d="M60 228C58 180 62 140 59 100S62 40 60 16" stroke="var(--plant-stem)" strokeWidth="4" strokeLinecap="round" />
        <Leaf x={59} y={196} angle={-160} delay={0.9} size={1.25} />
        <Leaf x={60} y={190} angle={-20} delay={1.0} size={1.2} />
        <Leaf x={60} y={152} angle={-150} delay={1.25} size={1.05} />
        <Leaf x={60} y={146} angle={-30} delay={1.35} size={1} />
        <Leaf x={60} y={112} angle={-140} delay={1.6} size={0.8} />
        <Leaf x={60} y={106} angle={-40} delay={1.7} size={0.78} />
        <Bloom x={60} y={22} r={8} delay={2.6} />
        <Bloom x={52} y={36} r={6.5} delay={2.4} />
        <Bloom x={68} y={42} r={6.5} delay={2.3} />
        <Bloom x={53} y={56} r={5.5} delay={2.15} />
        <Bloom x={67} y={66} r={5.5} delay={2.05} />
        <Bloom x={56} y={80} r={4.5} delay={1.95} />
      </g>
    </svg>
  );
}
