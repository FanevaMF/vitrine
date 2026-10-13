"use client";

import { useMemo, useState, type ReactNode } from "react";
import { cn } from "@/core/lib/utils";

export type FilterGroup = { key: "sector" | "country" | "language" | "feature"; label: string; options: { value: string; label: string }[] };
export type GridItem = { slug: string; sector: string; country: string; languages: readonly string[]; features: readonly string[]; card: ReactNode };
type Labels = { label: string; all: string; reset: string; empty: string; count: { zero: string; one: string; many: string } };

/** « n exemples » : gabarits du contenu (une fonction ne peut pas être passée à un composant client). */
const countLabel = (n: number, c: Labels["count"]) => (n === 0 ? c.zero : n === 1 ? c.one : c.many.replace("{n}", String(n)));

const matches = (item: GridItem, key: FilterGroup["key"], value: string) =>
  key === "sector" ? item.sector === value : key === "country" ? item.country === value : key === "language" ? item.languages.includes(value) : item.features.includes(value);

/**
 * Grille du catalogue avec filtres (un choix par groupe). Le HTML contient toutes les cartes : sans JavaScript, tout est
 * affiché. Le nombre de résultats est annoncé aux lecteurs d'écran.
 */
export function CatalogueGrid({ groups, items, labels }: { groups: FilterGroup[]; items: GridItem[]; labels: Labels }) {
  const [active, setActive] = useState<Partial<Record<FilterGroup["key"], string>>>({});
  const visible = useMemo(
    () => items.filter((item) => Object.entries(active).every(([key, value]) => !value || matches(item, key as FilterGroup["key"], value))),
    [items, active],
  );
  const filtered = Object.values(active).some(Boolean);
  const choose = (key: FilterGroup["key"], value?: string) => setActive((prev) => ({ ...prev, [key]: value }));

  return (
    <div>
      <div role="group" aria-label={labels.label} className="flex flex-col gap-4 rounded-[1.75rem] bg-surface p-5 ring-1 ring-line sm:p-6">
        {groups.map((group) => (
          <div key={group.key} role="group" aria-labelledby={`filtre-${group.key}`} className="flex flex-wrap items-center gap-2">
            <span id={`filtre-${group.key}`} className="mr-2 w-full text-sm font-semibold sm:w-32">
              {group.label}
            </span>
            {[{ value: "", label: labels.all }, ...group.options].map((option) => {
              const pressed = (active[group.key] ?? "") === option.value;
              return (
                <button
                  key={option.value || "all"}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => choose(group.key, option.value || undefined)}
                  className={cn(
                    "min-h-11 rounded-full px-4 text-sm font-medium ring-1 ring-inset transition-colors duration-(--dur-fast)",
                    pressed ? "bg-ink text-white ring-ink" : "bg-surface text-ink ring-ink/15 hover:ring-ink/40",
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p aria-live="polite" className="font-semibold">
            {countLabel(visible.length, labels.count)}
          </p>
          {filtered ? (
            <button type="button" onClick={() => setActive({})} className="min-h-11 rounded-full px-4 text-sm font-semibold text-accent underline underline-offset-4">
              {labels.reset}
            </button>
          ) : null}
        </div>
      </div>
      {visible.length ? (
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
          {visible.map((item) => (
            <li key={item.slug}>{item.card}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-[1.75rem] bg-alt p-8 text-center text-muted">{labels.empty}</p>
      )}
    </div>
  );
}
