import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { cn, isInternalHref } from "@/core/lib/utils";

type Props = {
  href: string;
  /** "primary" : prune pleine (action) · "light" : lait sur fond nuit · "outline" : contour nuit · "link" : lien souligné. */
  variant?: "primary" | "light" | "outline" | "link";
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  /** Flèche qui glisse au survol (par défaut sur les boutons pleins). */
  arrow?: boolean;
};

const base =
  "group/btn relative inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-center font-bold leading-tight " +
  "transition-transform duration-(--dur-base) ease-(--ease-out) hover:-translate-y-0.5 active:scale-[0.98]";

const variants = {
  primary: "btn-fill bg-accent text-white shadow-float [--fill:var(--accent-hover)]",
  light: "btn-fill bg-page text-brand [--fill:var(--surface)]",
  outline: "btn-fill border-[1.5px] border-brand text-brand [--fill:var(--accent-soft)]",
  link: "min-h-11 px-0 py-0 underline decoration-[1.5px] underline-offset-[6px] hover:translate-y-0",
} as const;

/** Les liens tel: reçoivent une icône téléphone ; les autres une flèche qui glisse au survol. */
export function Button({ href, variant = "primary", className, children, ariaLabel, arrow }: Props) {
  const isCall = href.startsWith("tel:");
  const showArrow = arrow ?? (variant !== "link" && !isCall);
  const content = (
    <>
      {isCall ? <Phone aria-hidden="true" className="size-5 shrink-0" /> : null}
      <span>{children}</span>
      {showArrow ? <ArrowRight aria-hidden="true" className="size-5 shrink-0 transition-transform duration-(--dur-base) ease-(--ease-out) group-hover/btn:translate-x-1" /> : null}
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
