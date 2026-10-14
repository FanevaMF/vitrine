import type { CSSProperties } from "react";
import { Container } from "@/core/components/Container";
import { Stitch } from "@/sites/tailleur-luxembourg/components/sections/Stitch";

type Props = { kicker?: string; title: string; intro?: string };

/** En-tête des pages intérieures : porte l'unique h1 ; lignes qui montent, couture dorée qui se coud, halo doré statique. */
export function PageIntro({ kicker, title, intro }: Props) {
  return (
    <header className="relative isolate overflow-x-clip pb-14 pt-10 md:pb-20 md:pt-16">
      <span aria-hidden="true" className="absolute -right-40 -top-40 -z-10 size-[34rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_14%,transparent),transparent)]" />
      <Container>
        {kicker ? <p className="kicker hero-in">{kicker}</p> : null}
        <h1 className="mt-5 max-w-4xl text-h1">
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="line-up block" style={{ "--i": 0 } as CSSProperties}>
              {title}
            </span>
          </span>
        </h1>
        <Stitch sew className="mt-7" />
        {intro ? (
          <p className="hero-in mt-7 max-w-3xl text-lead text-muted" style={{ "--i": 1 } as CSSProperties}>
            {intro}
          </p>
        ) : null}
      </Container>
    </header>
  );
}
