import Link from "next/link";

type Props = { label: string; action: { label: string; href: string }; secondary: { label: string; href: string } };

/** Barre fixe en bas d'écran (< lg) : « Collection » (filet doré) et « Rendez-vous » (or plein). Le pied de page réserve sa hauteur. */
export function MobileBar({ label, action, secondary }: Props) {
  const base = "inline-flex min-h-12 items-center justify-center font-semibold transition-transform duration-(--dur-fast) active:scale-[0.98]";
  return (
    <nav aria-label={label} className="fixed inset-x-0 bottom-0 z-30 grid h-[calc(var(--mobile-bar-h)+env(safe-area-inset-bottom))] grid-cols-2 gap-2.5 border-t border-accent/30 bg-alt/95 px-3 pb-[env(safe-area-inset-bottom)] pt-3 backdrop-blur-md lg:hidden">
      <Link href={secondary.href} className={`${base} border border-accent/50 text-ink`}>
        {secondary.label}
      </Link>
      <Link href={action.href} className={`${base} bg-accent text-night`}>
        {action.label}
      </Link>
    </nav>
  );
}
