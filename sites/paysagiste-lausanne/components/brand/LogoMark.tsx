/**
 * Logo d'Atelier Molasse : une feuille (angles arrondis en diagonale) traversée de trois terrasses en courbes de niveau
 * qui montent vers un soleil (concept « Feuille-terrasses », V41). Couleurs passées en props (variables CSS sur le site, hexadécimal pour les icônes générées).
 */
type Props = { className?: string; bg?: string; fg?: string; title?: string; /** Taille en px (images générées : Satori exige width/height). */ size?: number };

export function LogoMark({ className, bg = "var(--brand)", fg = "var(--accent)", title, size }: Props) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} focusable="false">
      <path d="M6 58V30C6 16.7 16.7 6 30 6h28v24c0 15.5-12.5 28-28 28Z" fill={bg} />
      <g fill="none" stroke={fg} strokeWidth="3.6" strokeLinecap="round">
        <path d="M14 47c9-7 22-10 35-9" />
        <path d="M17 37c8-6 19-9 31-8.5" />
        <path d="M22 27.5c6-4.5 14-6.6 23-6.5" />
      </g>
      <circle cx="47" cy="15.5" r="3.6" fill={fg} />
    </svg>
  );
}
