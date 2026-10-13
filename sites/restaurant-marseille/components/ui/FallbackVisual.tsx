import { useId, type ReactNode } from "react";
import { cn } from "@/core/lib/utils";

type Props = {
  /** "after" : fond de marque ; "before" : fond désaturé (comparaison avant/après). */
  tone?: "brand" | "before" | "after";
  /** Icône (lucide) centrée, décorative. */
  children?: ReactNode;
  className?: string;
};

/**
 * Visuel de repli (dégradé de marque + motif SVG) affiché tant qu'une photo n'existe pas.
 * Décoratif : l'information est portée par le texte alentour.
 */
export function FallbackVisual({ tone = "brand", children, className }: Props) {
  const uid = useId().replace(/:/g, "");
  const from = tone === "before" ? "var(--text-muted)" : "var(--brand-600)";
  const to = tone === "before" ? "var(--brand)" : "var(--brand)";
  return (
    <div aria-hidden="true" className={cn("absolute inset-0 overflow-hidden text-white", className)}>
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300">
        <defs>
          <linearGradient id={`g-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: from }} />
            <stop offset="1" style={{ stopColor: to }} />
          </linearGradient>
          <pattern id={`p-${uid}`} width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <circle cx="3" cy="3" r="1.6" fill="currentColor" opacity="0.18" />
          </pattern>
          <radialGradient id={`r-${uid}`} cx="0.85" cy="0.1" r="0.7">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.22" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#g-${uid})`} />
        <rect width="400" height="300" fill={`url(#p-${uid})`} />
        <rect width="400" height="300" fill={`url(#r-${uid})`} />
        <path d="M0 230 Q100 190 200 225 T400 205 V300 H0 Z" fill="currentColor" opacity="0.08" />
        <path d="M0 262 Q120 232 220 258 T400 246 V300 H0 Z" fill="currentColor" opacity="0.1" />
      </svg>
      {children ? <div className="absolute inset-0 flex items-center justify-center [&>svg]:size-1/4 [&>svg]:max-h-24 [&>svg]:min-h-10 [&>svg]:opacity-70">{children}</div> : null}
    </div>
  );
}
