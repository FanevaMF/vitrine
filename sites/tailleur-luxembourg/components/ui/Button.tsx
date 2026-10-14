import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { cn, isInternalHref } from "@/core/lib/utils";

type Props = {
  href: string;
  /** "primary" : or plein, texte nuit (action) · "ghost" : filet doré sur fond nuit · "ink" : contour nuit sur ivoire · "link" : lien souligné. */
  variant?: "primary" | "ghost" | "ink" | "link";
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  /** Flèche qui glisse au survol (par défaut sur les boutons pleins). */
  arrow?: boolean;
};

const base =
  "group/btn relative inline-flex min-h-13 items-center justify-center gap-3 px-7 py-3 text-center font-semibold leading-tight tracking-[0.04em] " +
  "transition-transform duration-(--dur-base) ease-(--ease-out) active:translate-y-px";

const variants = {
  primary: "btn-gold bg-accent text-night [--fill:var(--accent-hover)]",
  ghost: "btn-gold text-ink shadow-[inset_0_0_0_1px_var(--gold-line)] [--fill:color-mix(in_srgb,var(--accent)_14%,transparent)]",
  ink: "btn-gold text-night shadow-[inset_0_0_0_1.5px_var(--brand)] [--fill:color-mix(in_srgb,var(--brand)_8%,transparent)]",
  link: "min-h-11 px-0 py-0 font-semibold text-accent underline decoration-1 underline-offset-[6px]",
} as const;

/** Les liens tel: reçoivent une icône téléphone ; les autres une flèche qui glisse au survol. */
export function Button({ href, variant = "primary", className, children, ariaLabel, arrow }: Props) {
  const isCall = href.startsWith("tel:");
  const showArrow = arrow ?? (variant === "primary" && !isCall);
  const content = (
    <>
      {isCall ? <Phone aria-hidden="true" className="size-5 shrink-0" /> : null}
      <span>{children}</span>
      {showArrow ? <ArrowRight aria-hidden="true" className="size-4.5 shrink-0 transition-transform duration-(--dur-base) ease-(--ease-out) group-hover/btn:translate-x-1" /> : null}
    </>
  );
  const classes = cn(base, variants[variant], className);
  return isInternalHref(href) ? (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  ) : (
    <a href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </a>
  );
}
