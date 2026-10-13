import type { CSSProperties } from "react";
import { Container } from "@/core/components/Container";

type Props = { title: string; intro?: string };

/** En-tête des pages intérieures : porte l'unique h1, sur des halos flous (statiques). */
export function PageIntro({ title, intro }: Props) {
  return (
    <header className="relative isolate overflow-x-clip pb-14 pt-10 md:pb-20 md:pt-14">
      <span aria-hidden="true" className="absolute -left-40 -top-40 -z-10 size-[30rem] rounded-full bg-halo1 opacity-80 blur-[70px]" />
      <span aria-hidden="true" className="absolute -right-32 top-10 -z-10 size-[24rem] rounded-full bg-halo2 opacity-80 blur-[70px]" />
      <Container>
        <h1 className="max-w-4xl text-h1">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="line-up block" style={{ "--i": 0 } as CSSProperties}>
              {title}
            </span>
          </span>
        </h1>
        {intro ? (
          <p className="hero-in mt-6 max-w-3xl text-lead text-muted" style={{ "--i": 0 } as CSSProperties}>
            {intro}
          </p>
        ) : null}
      </Container>
    </header>
  );
}
