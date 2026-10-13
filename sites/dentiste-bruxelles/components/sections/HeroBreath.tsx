import type { CSSProperties } from "react";
import { CalendarDays, Globe, ShieldCheck } from "lucide-react";
import { Button } from "@/sites/dentiste-bruxelles/components/ui/Button";
import { Container } from "@/core/components/Container";
import { MotionPause } from "@/sites/dentiste-bruxelles/components/ui/MotionPause";
import { NextSlot } from "@/sites/dentiste-bruxelles/components/sections/NextSlot";
import { ToothScene } from "@/sites/dentiste-bruxelles/components/sections/ToothScene";

type Props = {
  pill: { place: string; text: string };
  lines: ReadonlyArray<string>;
  lead: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  trust: ReadonlyArray<string>;
  slot: { label: string; fallback: string; tag: string; intl: string };
  hand: { title: string; text: string };
  motion: { pause: string; play: string; pauseShort: string; playShort: string };
};

const trustIcons = [Globe, ShieldCheck, CalendarDays];

/**
 * Hero « Respirez. » : titre en lignes qui montent ; à droite, une molaire qui flotte (bulles, éclats), ondes et point-minuteur ; deux cartes flottantes ; halos qui dérivent.
 * LCP = le titre (texte peint d'emblée) ; toutes les boucles s'arrêtent avec le bouton Pause.
 */
export function HeroBreath({ pill, lines, lead, primary, secondary, trust, slot, hand, motion }: Props) {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-12 md:pb-28">
      <span aria-hidden="true" className="halo-1 absolute -left-52 -top-40 -z-10 size-[35rem] rounded-full bg-halo1 opacity-90 blur-[70px]" />
      <span aria-hidden="true" className="halo-2 absolute -bottom-40 -right-36 -z-10 size-[29rem] rounded-full bg-halo2 opacity-90 blur-[70px]" />
      <span aria-hidden="true" className="halo-3 absolute left-[38%] top-[30%] -z-10 size-[19rem] rounded-full bg-halo3 opacity-90 blur-[70px]" />
      <Container className="grid items-center gap-16 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <p className="hero-in inline-flex items-center gap-2.5 rounded-full bg-surface py-1.5 pl-2 pr-4 text-sm text-muted shadow-chip" style={{ "--i": 0 } as CSSProperties}>
            <b className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs text-accent">{pill.place}</b>
            {pill.text}
          </p>
          <h1 className="mt-6 text-hero">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span className={`line-up block ${i > 0 ? "font-semibold text-accent" : ""}`} style={{ "--i": i } as CSSProperties}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lead text-muted" style={{ "--i": 1 } as CSSProperties}>
            {lead}
          </p>
          <div className="hero-in mt-8 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ "--i": 2 } as CSSProperties}>
            <Button href={primary.href}>{primary.label}</Button>
            <Button href={secondary.href} variant="link">
              {secondary.label}
            </Button>
          </div>
          <ul className="hero-in mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.95rem] text-muted" style={{ "--i": 3 } as CSSProperties}>
            {trust.map((t, i) => {
              const Icon = trustIcons[i % trustIcons.length];
              return (
                <li key={t} className="flex items-center gap-2">
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-accent" />
                  {t}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative mx-auto mb-14 grid aspect-square w-[min(86vw,480px)] place-items-center lg:mb-0">
          {[0, 1, 2].map((k) => (
            <span key={k} aria-hidden="true" className="breath-ripple absolute inset-[6%] rounded-full border-[1.5px] border-accent/35" style={{ "--k": k } as CSSProperties} />
          ))}
          <span aria-hidden="true" className="breath-timer absolute inset-[3%] rounded-full border border-dashed border-accent/25">
            <i className="absolute -top-1.5 left-1/2 -ml-1.5 size-3 rounded-full bg-accent shadow-[0_0_0_5px] shadow-accent/20" />
          </span>
          <span aria-hidden="true" className="absolute inset-[12%] rounded-full bg-radial-[at_40%_35%] from-surface via-halo1 to-accent shadow-[0_50px_90px_-40px] shadow-accent/60" />
          <span className="absolute inset-[12%]">
            <ToothScene />
          </span>

          <div className="float-card absolute -left-[2%] top-0 z-20 max-w-44 rounded-[1.25rem] bg-surface px-4 py-3 text-[0.8rem] leading-snug shadow-soft sm:-left-[4%] sm:top-[6%] sm:max-w-56 sm:text-sm" style={{ "--d": "0.7s" } as CSSProperties}>
            <span className="text-muted">{slot.label}</span>
            <NextSlot intl={slot.intl} fallback={slot.fallback} />
            <span className="mt-1.5 inline-block rounded-full bg-accent-soft px-2 text-[0.7rem] font-bold text-accent">{slot.tag}</span>
          </div>
          <div className="float-card absolute -right-[2%] bottom-[4%] z-20 max-w-44 rounded-[1.25rem] bg-surface px-4 py-3 text-[0.8rem] leading-snug shadow-soft sm:-right-[4%] sm:bottom-[8%] sm:max-w-56 sm:text-sm" style={{ "--d": "0.95s" } as CSSProperties}>
            <strong className="block font-display text-[1.05rem] font-semibold tracking-[-0.02em]">{hand.title}</strong>
            <span className="text-muted">{hand.text}</span>
          </div>
          <MotionPause labels={motion} className="absolute -bottom-16 left-1/2 z-30 -translate-x-1/2 lg:-bottom-1 lg:left-auto lg:right-0 lg:translate-x-0" />
        </div>
      </Container>
    </section>
  );
}
