"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { TerraceScene } from "@/sites/paysagiste-lausanne/components/scene/TerraceScene";
import type { Season } from "@/sites/paysagiste-lausanne/site.config";

export type SeasonItem = { key: Season; imageAlt: string; /** Photo (absente : scène dessinée). */ image?: string; name: string; period: string; intro: string; tasks: ReadonlyArray<string> };
type Props = { tablistLabel: string; items: ReadonlyArray<SeasonItem>; cta: { label: string; href: string } };

/** Sélecteur de saisons (WAI-ARIA « tabs ») : flèches, Début, Fin. Tous les panneaux sont dans le HTML. */
export function SeasonSelector({ tablistLabel, items, cta }: Props) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const go = (i: number) => {
    const next = (i + items.length) % items.length;
    setActive(next);
    refs.current[next]?.focus();
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: items.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key]);
    }
  };
  const current = items[active];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <div role="tablist" aria-label={tablistLabel} className="mb-7 flex flex-wrap gap-2">
          {items.map((s, i) => (
            <button
              key={s.key}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`${uid}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${uid}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className="min-h-11 rounded-(--radius-pill) border-[1.5px] border-brand px-5 font-semibold text-brand transition-colors duration-(--dur-base) aria-selected:bg-brand aria-selected:text-accent-dark hover:bg-brand/10 aria-selected:hover:bg-brand"
            >
              {s.name}
            </button>
          ))}
        </div>
        {items.map((s, i) => (
          <div key={s.key} role="tabpanel" id={`${uid}-panel-${i}`} aria-labelledby={`${uid}-tab-${i}`} hidden={i !== active}>
            <p className="eyebrow text-muted">{s.period}</p>
            <h3 className="mt-2 text-h2 font-display">{s.name}</h3>
            <p className="mt-4 max-w-lg text-lead text-muted">{s.intro}</p>
            <ul className="mt-6 grid gap-3">
              {s.tasks.map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-3 h-0.5 w-5 shrink-0 bg-brand-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Link
          href={cta.href}
          className="btn-type mt-8 inline-flex min-h-12 items-center rounded-(--radius-control) border-[1.5px] border-brand bg-accent px-6 text-brand transition-colors duration-(--dur-fast) hover:bg-accent-hover"
        >
          {cta.label} →
        </Link>
      </div>
      <div className="season-view relative mx-auto aspect-square w-full max-w-lg overflow-hidden" data-season={current.key}>
        {current.image ? (
          <Image key={current.key} src={current.image} alt={current.imageAlt} fill sizes="(min-width:1024px) 32rem, 92vw" className="season-photo object-cover" />
        ) : (
          <TerraceScene season={current.key} className="absolute inset-0 size-full" />
        )}
        <span className="absolute right-4 top-4 rounded-(--radius-pill) bg-page px-4 py-1.5 text-sm font-semibold text-brand">{current.period}</span>
      </div>
    </div>
  );
}
