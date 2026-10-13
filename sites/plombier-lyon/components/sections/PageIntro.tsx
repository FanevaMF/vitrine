import type { ReactNode } from "react";
import { Container } from "@/core/components/Container";

type Props = { title: string; intro?: string; icon?: ReactNode };

/** En-tête de page de niveau 2+ : porte l'unique h1. */
export function PageIntro({ title, intro, icon }: Props) {
  return (
    <header className="relative overflow-hidden bg-alt py-12 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-accent-soft opacity-70 blur-3xl"
      />
      <Container className="relative">
        <div className="hero-in" style={{ "--i": 0 } as React.CSSProperties}>
          {icon ? <div className="mb-5">{icon}</div> : null}
          <h1 className="max-w-3xl text-h1 font-extrabold">{title}</h1>
        </div>
        {intro ? (
          <p className="hero-in mt-5 max-w-3xl text-lead text-muted" style={{ "--i": 1 } as React.CSSProperties}>
            {intro}
          </p>
        ) : null}
      </Container>
    </header>
  );
}
