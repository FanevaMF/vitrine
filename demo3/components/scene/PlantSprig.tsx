/**
 * Brin de sauge qui « se dessine » : chaque tige pousse du bas (scaleY), chaque feuille apparaît (scale + opacity).
 * Seulement transform et opacity (voir .plant dans globals.css) ; sans animation ou en mouvement réduit, le dessin est complet.
 */
const grow = (d: number) => ({ "--d": `${d}s` }) as React.CSSProperties;

export function PlantSprig({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 120 220" className={`plant ${className ?? ""}`} fill="none">
      <g stroke="var(--plant-stem)" strokeWidth="4.5" strokeLinecap="round">
        <path className="grow" style={grow(0.9)} vectorEffect="non-scaling-stroke" d="M60 215C60 160 54 120 62 80S66 34 60 14" />
        <path className="grow" style={grow(1.5)} vectorEffect="non-scaling-stroke" d="M60 170C40 164 26 150 18 130" />
        <path className="grow" style={grow(1.8)} vectorEffect="non-scaling-stroke" d="M62 125C84 118 98 104 106 84" />
      </g>
      <g fill="var(--plant-leaf)">
        <ellipse className="pop" style={grow(2.3)} cx="16" cy="124" rx="13" ry="6" transform="rotate(-55 16 124)" />
        <ellipse className="pop" style={grow(2.5)} cx="108" cy="78" rx="14" ry="6" transform="rotate(55 108 78)" />
        <ellipse className="pop" style={grow(2.1)} cx="44" cy="102" rx="12" ry="5" transform="rotate(-30 44 102)" />
        <ellipse className="pop" style={grow(2.2)} cx="78" cy="62" rx="12" ry="5" transform="rotate(30 78 62)" />
      </g>
      <g fill="var(--plant-bloom)">
        <circle className="pop" style={grow(2.8)} cx="60" cy="14" r="12" />
        <circle className="pop" style={grow(3)} cx="46" cy="30" r="7" />
        <circle className="pop" style={grow(3.1)} cx="74" cy="34" r="7" />
      </g>
    </svg>
  );
}
