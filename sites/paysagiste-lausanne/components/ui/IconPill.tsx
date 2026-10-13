import type { LucideIcon } from "lucide-react";
import { cn } from "@/core/lib/utils";

/** Icône 24 px (trait 1,75) dans une pastille arrondie `accent-soft`, colorée `brand-600`. */
export function IconPill({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-brand-600", className)}>
      <Icon className="size-6" strokeWidth={1.75} />
    </span>
  );
}
