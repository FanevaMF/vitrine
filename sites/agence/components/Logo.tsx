/** Monogramme : une vitrine (cadre) et sa ligne d'horizon, en couleur d'action. Décoratif : le nom est écrit à côté. */
export function Logo({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="9" fill="var(--ink)" />
      <rect x="7" y="8" width="18" height="16" rx="3" fill="none" stroke="var(--accent-on-dark)" strokeWidth="2.25" />
      <path d="M7 13.5h18" stroke="var(--accent-on-dark)" strokeWidth="2.25" />
      <circle cx="16" cy="19" r="2.25" fill="#FFFFFF" />
    </svg>
  );
}
