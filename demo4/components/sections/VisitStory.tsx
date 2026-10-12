"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Step = { time: string; title: string; text: string };
type Props = {
  steps: ReadonlyArray<Step>;
  /** Une photo par étape (rendue côté serveur) : dans le cadre collant (ordinateur) et dans l'étape (mobile). */
  stageImages: ReadonlyArray<ReactNode>;
  stepImages: ReadonlyArray<ReactNode>;
  headingLevel?: "h3";
};

/**
 * Récit au défilement : à gauche, une photo collante qui change en fondu à chaque étape, avec un compteur ; à droite, les
 * étapes et une ligne de progression qui se remplit. Sans JS : toutes les étapes sont lisibles, la première photo affichée.
 */
export function VisitStory({ steps, stageImages, stepImages }: Props) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const els = refs.current.filter((el): el is HTMLLIElement => el !== null);
    if (!("IntersectionObserver" in window) || els.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(els.indexOf(e.target as HTMLLIElement));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const progress = steps.length > 1 ? active / (steps.length - 1) : 1;
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-18">
      <div aria-hidden="true" className="sticky top-28 hidden h-[min(72vh,620px)] overflow-hidden rounded-(--radius-xl) bg-alt lg:block">
        <span className="absolute left-5 top-5 z-10 rounded-full bg-surface/90 px-3.5 py-1.5 font-display font-semibold">
          {active + 1} / {steps.length}
        </span>
        {stageImages.map((img, i) => (
          <figure key={i} className="story-figure absolute inset-0 m-0" data-active={i === active}>
            {img}
          </figure>
        ))}
      </div>
      <ol className="relative">
        <span aria-hidden="true" className="absolute bottom-2 left-[23px] top-2 w-0.5 bg-alt" />
        <span aria-hidden="true" className="story-bar absolute bottom-2 left-[23px] top-2 w-0.5 bg-accent" style={{ "--p": progress } as CSSProperties} />
        {steps.map((s, i) => {
          const on = i <= active;
          return (
            <li
              key={s.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="relative pb-16 pl-19 lg:flex lg:min-h-[56vh] lg:flex-col lg:justify-center lg:pb-0"
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0 grid size-12 place-items-center rounded-full border-2 font-display text-lg font-semibold transition-[background-color,border-color,color,transform] duration-(--dur-base) ease-(--ease-out) lg:top-[calc(50%-24px)] ${on ? "scale-105 border-accent bg-accent text-white" : "border-alt bg-surface text-muted"}`}
              >
                {i + 1}
              </span>
              <span className="text-sm font-bold text-accent">{s.time}</span>
              <h3 className="mt-2 text-[clamp(1.6rem,1.2rem+1.5vw,2.3rem)] leading-tight">{s.title}</h3>
              <p className="mt-3 max-w-md text-muted">{s.text}</p>
              <div className="relative mt-5 aspect-4/3 overflow-hidden rounded-(--radius-l) bg-alt lg:hidden">{stepImages[i]}</div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
