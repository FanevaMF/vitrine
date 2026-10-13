import Link from "next/link";
import { Phone } from "lucide-react";
import { cn } from "@/core/lib/utils";

type Props = {
  label: string;
  call: { label: string; href: string };
  action: { label: string; href: string };
  /** Bouton mis en avant (plein) : l'appel (artisan, urgence) ou l'action principale (réservation…). */
  emphasis?: "call" | "action";
};

/* Lime + texte de marque + contour : le lime seul est illisible sur fond clair (même règle que Button). */
const filled = "border-[1.5px] border-brand bg-accent text-brand hover:bg-accent-hover";
const outlined = "border-[1.5px] border-brand text-brand hover:bg-brand hover:text-white";
const base = "inline-flex min-h-12 items-center justify-center gap-2 btn-type rounded-(--radius-control) transition-colors duration-(--dur-fast) active:scale-[0.98]";

/**
 * Barre fixe en bas d'écran (< lg) : 64 px + zone sûre iOS. Le pied de page réserve la même hauteur
 * (padding-bottom) pour n'être jamais masqué.
 */
export function MobileCallBar({ label, call, action, emphasis = "call" }: Props) {
  return (
    <nav
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-30 grid h-[calc(var(--mobile-bar-h)+env(safe-area-inset-bottom))] grid-cols-2 gap-2 border-t border-line bg-surface/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-sm lg:hidden"
    >
      <a href={call.href} className={cn(base, emphasis === "call" ? filled : outlined)}>
        <Phone aria-hidden="true" className="size-5" />
        {call.label}
      </a>
      <Link href={action.href} className={cn(base, emphasis === "action" ? filled : outlined)}>
        {action.label}
      </Link>
    </nav>
  );
}
