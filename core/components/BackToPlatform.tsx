import { ArrowLeft } from "lucide-react";

/**
 * Bouton « Retour » vers l'accueil du site de l'offre, placé dans le bandeau démo de chaque site.
 * Lien classique (et non next/link) : le site de l'offre a son propre layout racine, la page se recharge.
 * Couleur héritée du bandeau (toujours sur fond sombre).
 */
export function BackToPlatform({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      data-retour-offre=""
      className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3 font-semibold ring-1 ring-inset ring-white/40 transition-colors duration-150 hover:bg-white/15"
    >
      <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={2.25} />
      {label}
    </a>
  );
}
