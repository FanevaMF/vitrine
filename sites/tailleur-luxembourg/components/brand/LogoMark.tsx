import { cn } from "@/core/lib/utils";

/**
 * Monogramme de l'Atelier Pétrusse : « AP » en italique dans un double anneau doré (le second en pointillé, comme une
 * couture). SVG sans identifiant : plusieurs logos par page sans doublon d'id. Icônes générées : app/icon.tsx.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 42 42" aria-hidden="true" className={cn("shrink-0", className)}>
      <circle cx="21" cy="21" r="20" fill="none" stroke="var(--accent)" />
      <circle cx="21" cy="21" r="16.5" fill="none" stroke="var(--accent)" strokeDasharray="2 2.4" opacity=".7" />
      <text x="21" y="26.5" textAnchor="middle" fontFamily="var(--font-heading)" fontStyle="italic" fontSize="15" fill="currentColor">
        AP
      </text>
    </svg>
  );
}
