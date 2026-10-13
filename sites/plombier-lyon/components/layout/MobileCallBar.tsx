import Link from "next/link";
import { Phone } from "lucide-react";

type Props = {
  label: string;
  call: { label: string; href: string };
  quote: { label: string; href: string };
};

/**
 * Barre fixe en bas d'écran (< lg) : 64 px + zone sûre iOS. Le pied de page réserve la même hauteur
 * (padding-bottom) pour n'être jamais masqué.
 */
export function MobileCallBar({ label, call, quote }: Props) {
  return (
    <nav
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-30 grid h-[calc(var(--mobile-bar-h)+env(safe-area-inset-bottom))] grid-cols-2 gap-2 border-t border-line bg-surface/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-sm lg:hidden"
    >
      <a
        href={call.href}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-(--radius-control) bg-accent font-bold text-white transition-colors duration-(--dur-fast) hover:bg-accent-hover active:scale-[0.98]"
      >
        <Phone aria-hidden="true" className="size-5" />
        {call.label}
      </a>
      <Link
        href={quote.href}
        className="inline-flex min-h-12 items-center justify-center rounded-(--radius-control) border-2 border-brand font-bold text-brand transition-colors duration-(--dur-fast) hover:bg-brand hover:text-white active:scale-[0.98]"
      >
        {quote.label}
      </Link>
    </nav>
  );
}
