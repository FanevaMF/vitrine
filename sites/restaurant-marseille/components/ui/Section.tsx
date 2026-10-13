import type { ReactNode } from "react";
import { Container } from "@/core/components/Container";
import { cn } from "@/core/lib/utils";

type Props = {
  id?: string;
  labelledBy?: string;
  tone?: "white" | "light" | "dark";
  className?: string;
  children: ReactNode;
};

/** Rythme vertical : 56 px mobile -> 112 px bureau ; fonds alternés clair / alternatif / foncé. */
export function Section({ id, labelledBy, tone = "white", className, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "py-14 md:py-24 lg:py-28",
        tone === "light" && "bg-alt",
        tone === "dark" && "on-dark bg-brand text-white",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
