import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/core/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "on-dark";
  arrow?: boolean;
  className?: string;
};

const variants = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  secondary: "bg-surface text-ink ring-1 ring-inset ring-ink/15 hover:ring-ink/40",
  "on-dark": "bg-white text-ink hover:bg-accent-soft",
};

/** Bouton-lien : hauteur ≥ 48 px, pilule, flèche qui glisse au survol. */
export function Button({ href, children, variant = "primary", arrow = true, className }: Props) {
  const external = !href.startsWith("/") || href.startsWith("/demo/");
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold transition-colors duration-(--dur-fast) active:scale-[0.98]",
    variants[variant],
    className,
  );
  const content = (
    <>
      {children}
      {arrow ? <ArrowRight aria-hidden="true" className="arrow size-4 shrink-0" strokeWidth={2.25} /> : null}
    </>
  );
  // Une démo a son propre layout racine : on y entre par un lien classique (rechargement complet, sans préchargement).
  return external ? (
    <a href={href} className={classes}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
