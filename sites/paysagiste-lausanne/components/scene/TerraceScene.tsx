import type { Season } from "@/sites/paysagiste-lausanne/site.config";

type Props = { season?: Season; label?: string; className?: string };

/**
 * Jardin en terrasses dessiné en SVG (illustration, en attendant les photos). Les couleurs viennent de variables CSS
 * `--sc-*` définies par saison dans globals.css : changer `season` change la scène, sans redessiner.
 * Décoratif par défaut ; `label` en fait une image décrite.
 */
export function TerraceScene({ season = "summer", label, className }: Props) {
  const f = (v: string) => ({ fill: `var(--sc-${v})` });
  return (
    <svg
      viewBox="0 0 400 520"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      data-season={season}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <rect width="400" height="520" style={f("sky")} />
      <path d="M0 190Q120 150 230 175T400 160V230H0Z" style={{ ...f("h3"), opacity: 0.45 }} />
      <rect y="205" width="400" height="55" style={f("lake")} />
      <path d="M0 255Q100 215 210 240T400 225V330H0Z" style={f("h1")} />
      <path d="M0 300H400V312H0Z" style={f("wall")} />
      <path d="M0 312Q150 290 400 308V400H0Z" style={f("h2")} />
      <path d="M0 395H400V408H0Z" style={f("wall")} />
      <path d="M0 408H400V520H0Z" style={f("h3")} />
      <g style={f("bloom")}>
        <circle cx="60" cy="350" r="9" />
        <circle cx="92" cy="362" r="7" />
        <circle cx="300" cy="340" r="10" />
        <circle cx="330" cy="356" r="7" />
        <circle cx="150" cy="455" r="10" />
        <circle cx="250" cy="470" r="8" />
        <circle cx="210" cy="285" r="6" />
      </g>
      <g style={f("h3")}>
        <circle cx="340" cy="270" r="22" />
        <circle cx="40" cy="272" r="18" />
        <circle cx="120" cy="438" r="26" />
        <circle cx="318" cy="448" r="28" />
      </g>
      <path d="M20 300v12M60 300v12M100 300v12M140 300v12M180 300v12M220 300v12M260 300v12M300 300v12M340 300v12M380 300v12" stroke="var(--sc-wall)" strokeWidth="2" opacity=".8" />
    </svg>
  );
}
