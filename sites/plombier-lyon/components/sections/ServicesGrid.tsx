import { SITE_BASE } from "@/sites/plombier-lyon/base";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { IconPill } from "@/sites/plombier-lyon/components/ui/IconPill";
import { MediaFrame } from "@/sites/plombier-lyon/components/ui/MediaFrame";
import { Reveal } from "@/sites/plombier-lyon/components/ui/Reveal";
import { Section } from "@/sites/plombier-lyon/components/ui/Section";
import { SectionTitle } from "@/sites/plombier-lyon/components/ui/SectionTitle";
import { serviceIcons } from "@/sites/plombier-lyon/lib/icons";
import { cn } from "@/core/lib/utils";
import type { Service } from "@/sites/plombier-lyon/site.config";

type Props = {
  id: string;
  title?: string;
  subtitle?: string;
  services: ReadonlyArray<Service>;
  priceLabel: string;
  delayLabel?: string;
  linkLabel: string;
};

/** Grille bento sur 6 colonnes : les premières cartes sont plus larges pour que la dernière ligne soit pleine. */
function spanFor(index: number, total: number): { wide: boolean; cls: string } {
  const rest = total % 3;
  if (rest === 2 && index < 2) return { wide: true, cls: "lg:col-span-3" };
  if (rest === 1 && index === 0) return { wide: true, cls: "lg:col-span-6" };
  return { wide: false, cls: "lg:col-span-2" };
}

export function ServicesGrid({ id, title, subtitle, services, priceLabel, delayLabel, linkLabel }: Props) {
  return (
    <Section labelledBy={title ? id : undefined}>
      {title ? <SectionTitle id={id} title={title} subtitle={subtitle} /> : null}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
        {services.map((s, i) => {
          const { wide, cls } = spanFor(i, services.length);
          const Icon = serviceIcons[s.icon];
          return (
            <Reveal as="li" key={s.slug} index={i % 3} className={cn("sm:col-span-1", cls)}>
              <article
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-(--radius-card) border border-line bg-surface shadow-soft",
                  "transition-[transform,box-shadow] duration-(--dur-base) ease-(--ease-out) hover:-translate-y-1 hover:shadow-lift focus-within:shadow-lift",
                  wide && "lg:flex-row",
                )}
              >
                <MediaFrame
                  image={s.image}
                  sizes={wide ? "(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
                  className={cn("aspect-[4/3] shrink-0", wide && "lg:aspect-auto lg:w-[45%]")}
                  imageClassName="group-hover:scale-[1.04]"
                  fallbackIcon={<Icon strokeWidth={1.25} />}
                />
                <div className="flex flex-1 flex-col p-6">
                  <IconPill icon={Icon} className={cn("-mt-12 mb-4 border-4 border-surface shadow-soft", wide && "lg:mt-0 lg:border-0 lg:shadow-none")} />
                  <h3 className="text-h3 font-bold">{s.name}</h3>
                  <p className="mt-2 flex-1 text-muted">{s.summary}</p>
                  <p className="mt-5 text-ink">
                    {priceLabel} <strong className="text-brand">{s.priceFrom}</strong>
                    <span className="block text-sm text-muted">{s.priceNote}</span>
                  </p>
                  <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted">
                    <Clock aria-hidden="true" className="size-4" strokeWidth={1.75} />
                    {delayLabel ? `${delayLabel} : ${s.delay}` : s.delay}
                  </p>
                  <Link
                    href={`${SITE_BASE}/services/${s.slug}`}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-600 after:absolute after:inset-0 after:content-[''] hover:text-brand"
                  >
                    {linkLabel}
                    <span className="sr-only"> : {s.name}</span>
                    <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-(--dur-fast) ease-(--ease-out) group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
