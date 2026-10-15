import type { CSSProperties } from "react";
import Link from "next/link";
import { Container } from "@/core/components/Container";
import { Button } from "@/sites/tailleur-luxembourg/components/ui/Button";
import { Photo } from "@/sites/tailleur-luxembourg/components/ui/Photo";
import { Hotspot } from "@/sites/tailleur-luxembourg/components/sections/Hotspot";
import { Stitch } from "@/sites/tailleur-luxembourg/components/sections/Stitch";

type Link_ = { label: string; href: string };
type Props = {
  kicker: string;
  lines: ReadonlyArray<string>;
  lead: string;
  image: { src: string; alt: string };
  hotspots: ReadonlyArray<{ label: string; title: string; text: string }>;
  primary: Link_;
  secondary: Link_;
  chips: { label: string; items: ReadonlyArray<Link_> };
  seal: string;
};

/** Positions des points d'intérêt sur la photo (smoking, mains qui ferment la veste) : revers, boutonnière, manche à la montre. */
const SPOTS = [
  { x: "28%", y: "30%", side: "right" },
  { x: "47%", y: "67%", side: "right" },
  { x: "72%", y: "86%", side: "left" },
] as const;

/**
 * Hero « vitrine » : le titre (texte, peint d'emblée : c'est lui le LCP) et la pièce dans une arche dorée qui se
 * dévoile, avec ses points d'intérêt, deux échantillons d'étoffe qui flottent et un sceau qui tourne.
 */
export function HeroVitrine({ kicker, lines, lead, image, hotspots, primary, secondary, chips, seal }: Props) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-12 md:pt-16">
      <span aria-hidden="true" className="absolute right-[-10%] top-0 -z-0 size-[46rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_13%,transparent),transparent)]" />
      <Container className="relative grid items-center gap-16 lg:min-h-[calc(100svh-11rem)] lg:grid-cols-2">
        <div>
          <p className="kicker hero-in">{kicker}</p>
          <h1 id="hero-title" className="mt-6 text-hero">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.08em]">
                <span className="line-up block" style={{ "--i": i } as CSSProperties}>
                  {i === lines.length - 1 ? <em>{l}</em> : l}
                </span>
              </span>
            ))}
          </h1>
          <Stitch sew className="mt-6" />
          <p className="hero-in mt-7 max-w-lg text-lead text-muted" style={{ "--i": 1 } as CSSProperties}>
            {lead}
          </p>
          <div className="hero-in mt-9 flex flex-wrap gap-3.5" style={{ "--i": 2 } as CSSProperties}>
            <Button href={primary.href}>{primary.label}</Button>
            <Button href={secondary.href} variant="ghost">
              {secondary.label}
            </Button>
          </div>
          <nav aria-label={chips.label} className="hero-in mt-10" style={{ "--i": 3 } as CSSProperties}>
            <ul className="flex flex-wrap gap-2">
              {chips.items.map((c) => (
                <li key={c.label}>
                  <Link
                    href={c.href}
                    className="inline-flex min-h-11 items-center rounded-full border border-accent/35 px-4 text-[0.8125rem] tracking-[0.05em] text-muted transition-[color,border-color,translate] duration-(--dur-base) hover:-translate-y-0.5 hover:border-accent hover:text-ink"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="relative mx-auto aspect-4/5 w-full max-w-[34rem]">
          <span aria-hidden="true" className="absolute inset-x-[2%] -inset-y-3.5 rounded-t-full border border-accent/30 after:absolute after:inset-2 after:rounded-t-full after:border after:border-dashed after:border-accent/25 after:content-['']" />
          <div className="absolute inset-x-[6%] inset-y-0 overflow-hidden rounded-t-full shadow-deep">
            <div className="arch-photo absolute inset-0">
              <Photo src={image.src} alt={image.alt} sizes="(min-width: 1024px) 480px, 90vw" priority />
            </div>
            <span aria-hidden="true" className="arch-cover absolute inset-0 bg-page" />
          </div>
          {hotspots.map((h, i) => (
            <Hotspot key={h.title} x={SPOTS[i].x} y={SPOTS[i].y} side={SPOTS[i].side} index={i} label={h.label} title={h.title} text={h.text} />
          ))}
          <span aria-hidden="true" className="float-swatch cloth-glen absolute bottom-[14%] left-[-4%] z-[5] aspect-square w-[24%] border border-white/5 shadow-card [--r:-8deg] [--t:9s]" />
          <span aria-hidden="true" className="float-swatch cloth-chalk absolute -bottom-[3%] right-[-5%] z-[5] aspect-square w-[20%] border border-white/5 shadow-card [--d:-4s] [--r:7deg] [--t:11s]" />
          <div aria-hidden="true" className="absolute -right-[2%] -top-[2%] z-[5] aspect-square w-[26%]">
            <svg viewBox="0 0 100 100" className="spin-slow size-full">
              <defs>
                <path id="hero-seal-path" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
              </defs>
              <text fill="var(--accent)" fontSize="9.4" fontWeight="600" letterSpacing="3.1" style={{ textTransform: "uppercase" }}>
                <textPath href="#hero-seal-path" textLength="232" lengthAdjust="spacingAndGlyphs">{seal}</textPath>
              </text>
            </svg>
            <span className="absolute inset-[32%] grid place-items-center rounded-full bg-accent font-display text-lg italic text-night">AP</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
