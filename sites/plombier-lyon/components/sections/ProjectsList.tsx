"use client";

import { useMemo, useState, type ReactNode } from "react";
import { BeforeAfterSlider } from "@/sites/plombier-lyon/components/features/BeforeAfterSlider";
import { Card } from "@/sites/plombier-lyon/components/ui/Card";
import { Reveal } from "@/sites/plombier-lyon/components/ui/Reveal";
import { Section } from "@/sites/plombier-lyon/components/ui/Section";
import { SectionTitle } from "@/sites/plombier-lyon/components/ui/SectionTitle";
import { cn, fillTemplate } from "@/core/lib/utils";
import type { Project } from "@/sites/plombier-lyon/site.config";

export type ProjectWithMedia = Project & { available: { before: boolean; after: boolean } };

type Props = {
  id: string;
  title?: string;
  subtitle?: string;
  projects: ReadonlyArray<ProjectWithMedia>;
  durationLabel: string;
  sliderLabels: { before: string; after: string; compare: string; hint: string };
  /** Si fourni, affiche le filtre par service (libellé « Tous » = filterAll). */
  filter?: { allLabel: string; groupLabel: string; countLabel: string };
  /** Démo : badge affiché sur chaque carte pour signaler une photo d'illustration. */
  exampleBadge?: string;
  /** Contenu après la liste (ex. lien « Voir toutes nos réalisations »). */
  footer?: ReactNode;
};

export function ProjectsList({ id, title, subtitle, projects, durationLabel, sliderLabels, filter, exampleBadge, footer }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const services = useMemo(() => Array.from(new Set(projects.map((p) => p.service))), [projects]);
  const shown = active ? projects.filter((p) => p.service === active) : projects;

  return (
    <Section labelledBy={title ? id : undefined}>
      {title ? <SectionTitle id={id} title={title} subtitle={subtitle} /> : null}

      {filter ? (
        <div role="group" aria-label={filter.groupLabel} className="js-only mb-8 flex flex-wrap gap-2">
          {[null, ...services].map((s) => {
            const pressed = active === s;
            return (
              <button
                key={s ?? "all"}
                type="button"
                aria-pressed={pressed}
                onClick={() => setActive(s)}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full border-2 px-5 font-semibold transition-colors duration-(--dur-fast) ease-(--ease-out)",
                  pressed ? "border-brand bg-brand text-white" : "border-line bg-surface text-brand hover:border-brand",
                )}
              >
                {s ?? filter.allLabel}
              </button>
            );
          })}
          <p role="status" className="sr-only">
            {fillTemplate(filter.countLabel, { count: shown.length })}
          </p>
        </div>
      ) : null}

      <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {shown.map((p, i) => (
          <Reveal as="li" key={p.slug} index={i % 2}>
            <Card as="article" interactive className="h-full p-4 sm:p-5">
              <BeforeAfterSlider before={p.before} after={p.after} labels={sliderLabels} available={p.available} />
              <div className="px-1 pb-1 pt-5">
                <div className="flex flex-wrap gap-2">
                  <p className="inline-block rounded-full bg-accent-soft px-3 py-0.5 text-xs font-semibold text-brand">{p.service}</p>
                  {exampleBadge ? (
                    <p className="inline-block rounded-full border border-line px-3 py-0.5 text-xs font-semibold text-muted">{exampleBadge}</p>
                  ) : null}
                </div>
                <h3 className="mt-3 text-h3 font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">
                  {p.city} · {durationLabel} : {p.duration}
                </p>
                <p className="mt-3">{p.description}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </ul>
      {footer ? <div className="mt-10">{footer}</div> : null}
    </Section>
  );
}
