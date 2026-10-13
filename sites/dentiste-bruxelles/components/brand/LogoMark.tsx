import { cn } from "@/core/lib/utils";

/**
 * Logo d'Émail : une petite sphère (lait → lilas → prune) qui reprend le cercle du hero, suivie du nom en minuscules.
 * Dégradé CSS (pas de SVG à identifiant : plusieurs logos par page sans doublon d'id). Icônes générées : app/icon.tsx.
 */
export function LogoMark({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block shrink-0 rounded-full bg-radial-[at_35%_35%] from-surface via-halo1 to-accent", className)} />;
}
