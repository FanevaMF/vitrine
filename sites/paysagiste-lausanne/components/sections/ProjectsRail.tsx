import Link from "next/link";
import { TerraceScene } from "@/sites/paysagiste-lausanne/components/scene/TerraceScene";
import { MediaFrame } from "@/sites/paysagiste-lausanne/components/ui/MediaFrame";
import { imageAvailable } from "@/sites/paysagiste-lausanne/lib/images";
import type { Img } from "@/sites/paysagiste-lausanne/lib/types";
import type { Season } from "@/sites/paysagiste-lausanne/site.config";

export type RailProject = { image: Img; id: string; href: string; title: string; text: string; place: string; season: Season; facts: string[] };
type CardProps = { project: RailProject; exampleTag: string; className?: string };

/** Fiche de réalisation : le titre est le lien, étendu à toute la carte. */
export function ProjectCard({ project: p, exampleTag, className }: CardProps) {
  return (
    <article className={`group relative overflow-hidden rounded-(--radius-card) border border-line bg-surface ${className ?? ""}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        {imageAvailable(p.image.src) ? (
          <MediaFrame image={p.image} sizes="(min-width:1024px) 24rem, (min-width:640px) 45vw, 80vw" className="size-full" imageClassName="group-hover:scale-105" />
        ) : (
          <TerraceScene season={p.season} className="absolute inset-0 size-full transition-transform duration-(--dur-slow) ease-(--ease-out) group-hover:scale-105" />
        )}
        <span className="absolute left-3 top-3 rounded-(--radius-pill) bg-page px-3 py-1 text-xs font-semibold text-brand">{exampleTag}</span>
      </div>
      <div className="p-5">
        <h3 className="text-h3 font-display leading-tight">
          <Link href={p.href} className="after:absolute after:inset-0">
            {p.title}
          </Link>
        </h3>
        <p className="mt-2 text-muted">{p.text}</p>
        <p className="eyebrow mt-4 text-brand-600">{p.place}</p>
        <ul className="mt-1 flex flex-wrap gap-x-4 text-sm tabular-nums text-muted">
          {p.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

type Props = { items: ReadonlyArray<RailProject>; exampleTag: string; label: string };

/** Défilement horizontal natif (`scroll-snap`, sans JavaScript) : au doigt, à la molette ou au clavier (zone focalisable). */
export function ProjectsRail({ items, exampleTag, label }: Props) {
  return (
    <div tabIndex={0} role="region" aria-label={label} className="rail flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6">
      {items.map((p) => (
        <ProjectCard key={p.id} project={p} exampleTag={exampleTag} className="w-[min(78vw,23.5rem)] shrink-0 snap-start" />
      ))}
    </div>
  );
}
