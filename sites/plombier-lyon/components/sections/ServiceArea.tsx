import { MapPin } from "lucide-react";
import { MediaFrame } from "@/sites/plombier-lyon/components/ui/MediaFrame";
import { Reveal } from "@/sites/plombier-lyon/components/ui/Reveal";
import { Section } from "@/sites/plombier-lyon/components/ui/Section";
import { SectionTitle } from "@/sites/plombier-lyon/components/ui/SectionTitle";
import type { Img } from "@/sites/plombier-lyon/site.config";

type Props = {
  id: string;
  title: string;
  intro: string;
  note: string;
  map: Img;
  communes: ReadonlyArray<{ name: string; postalCode: string }>;
};

export function ServiceArea({ id, title, intro, note, map, communes }: Props) {
  return (
    <Section tone="light" labelledBy={id}>
      <SectionTitle id={id} title={title} subtitle={intro} />
      <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <Reveal>
          <MediaFrame
            image={map}
            sizes="(min-width: 1024px) 520px, 100vw"
            className="aspect-[16/10] rounded-(--radius-card) border border-line shadow-soft"
            fallbackIcon={<MapPin strokeWidth={1.25} />}
          />
        </Reveal>
        <Reveal index={1}>
          <ul className="flex flex-wrap gap-2.5">
            {communes.map((c) => (
              <li key={c.name} className="rounded-full border border-line bg-surface px-4 py-2 text-base leading-tight">
                <span className="font-medium text-brand">{c.name}</span> <span className="text-sm text-muted">{c.postalCode}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-3 rounded-2xl bg-accent-soft p-4 font-semibold text-brand">
            <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-600" strokeWidth={1.75} />
            {note}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
