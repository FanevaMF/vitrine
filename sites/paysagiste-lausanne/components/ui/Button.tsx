import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { cn, isInternalHref } from "@/core/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

type Props = {
  href: string;
  variant?: Variant;
  /** "dark" : bouton posé sur un fond foncé (accent clair + texte de marque). */
  tone?: "light" | "dark";
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
};

const base =
  "group/btn btn-type inline-flex min-h-12 items-center justify-center gap-2 rounded-(--radius-control) px-6 py-3 text-center leading-tight " +
  "transition-[background-color,color,border-color,transform] duration-(--dur-fast) ease-(--ease-out) active:scale-[0.98]";

const variants: Record<"light" | "dark", Record<Variant, string>> = {
  light: {
    /* Le lime est illisible seul sur fond clair : contour de la couleur de marque (WCAG 1.4.11). */
    primary: "border-[1.5px] border-brand bg-accent text-brand hover:bg-accent-hover",
    secondary: "border-2 border-brand text-brand hover:bg-brand hover:text-white",
    ghost: "text-brand-600 underline-offset-4 hover:underline",
  },
  dark: {
    primary: "bg-accent-dark text-brand hover:bg-white",
    secondary: "border-2 border-white text-white hover:bg-white hover:text-brand",
    ghost: "text-white underline-offset-4 hover:underline",
  },
};

/** Les liens tel: reçoivent une icône téléphone à gauche, les autres une flèche qui glisse au survol. */
export function Button({ href, variant = "primary", tone = "light", className, children, ariaLabel }: Props) {
  const isCall = href.startsWith("tel:");
  const content = (
    <>
      {isCall ? <Phone aria-hidden="true" className="call-pulse size-5 shrink-0" strokeWidth={2} /> : null}
      <span>{children}</span>
      {!isCall && variant !== "ghost" ? (
        <ArrowRight aria-hidden="true" className="size-5 shrink-0 transition-transform duration-(--dur-fast) ease-(--ease-out) group-hover/btn:translate-x-1" strokeWidth={2} />
      ) : null}
    </>
  );
  const classes = cn(base, "btn-sweep", variants[tone][variant], className);
  if (isInternalHref(href)) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel} data-variant={variant} data-tone={tone}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} aria-label={ariaLabel} data-variant={variant} data-tone={tone}>
      {content}
    </a>
  );
}
