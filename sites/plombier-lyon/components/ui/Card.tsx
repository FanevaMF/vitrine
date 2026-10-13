import type { ElementType, ReactNode } from "react";
import { cn } from "@/core/lib/utils";

type Props = {
  as?: ElementType;
  className?: string;
  /** Survol : montée de 4 px et ombre renforcée (cartes cliquables ou mises en avant). */
  interactive?: boolean;
  children: ReactNode;
};

export function Card({ as: Tag = "div", className, interactive = false, children }: Props) {
  return (
    <Tag
      className={cn(
        "rounded-(--radius-card) border border-line bg-surface p-6 shadow-soft",
        interactive &&
          "transition-[transform,box-shadow] duration-(--dur-base) ease-(--ease-out) hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
