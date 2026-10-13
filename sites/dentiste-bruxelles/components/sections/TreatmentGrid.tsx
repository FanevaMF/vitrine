import Link from "next/link";
import { Clock } from "lucide-react";
import { Reveal } from "@/sites/dentiste-bruxelles/components/ui/Reveal";
import { Photo } from "@/sites/dentiste-bruxelles/components/ui/Photo";

type Item = { id: string; href: string; name: string; summary: string; image: { src: string; alt: string }; badge: string };
type Props = {
  items: ReadonlyArray<Item>;
  readMore: string;
  /** Carte « urgences » sur fond nuit (facultative), avec le numéro réel de la garde. */
  emergency?: { title: string; text: string; phone: string; phoneHref: string; source: string; link: { label: string; href: string } };
};

/** Cartes photo des soins : zoom lent de la photo et flèche qui glisse au survol. */
export function TreatmentGrid({ items, readMore, emergency }: Props) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((t, i) => (
        <Reveal as="li" key={t.id} index={i % 3}>
          <Link href={t.href} className="group flex h-full flex-col overflow-hidden rounded-(--radius-l) bg-surface shadow-soft transition-transform duration-(--dur-base) ease-(--ease-out) hover:-translate-y-2">
            <div className="relative aspect-4/3 overflow-hidden bg-alt">
              <Photo src={t.image.src} alt={t.image.alt} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-900 ease-(--ease-out) group-hover:scale-107" />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-surface/90 px-3 py-1 text-[0.8rem] font-bold">{t.badge}</span>
            </div>
            <div className="flex flex-1 flex-col gap-2 px-6.5 pb-7 pt-6">
              <h3 className="text-h3">{t.name}</h3>
              <p className="text-muted">{t.summary}</p>
              <span className="mt-auto flex items-center gap-2 pt-3 font-bold text-accent">
                {readMore}
                <i aria-hidden="true" className="not-italic transition-transform duration-(--dur-base) ease-(--ease-out) group-hover:translate-x-1.5">
                  →
                </i>
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
      {emergency ? (
        <Reveal as="li" index={items.length % 3} className="on-dark flex flex-col overflow-hidden rounded-(--radius-l) bg-brand text-page shadow-soft">
          <div aria-hidden="true" className="grid aspect-4/3 place-items-center bg-radial-[at_30%_30%] from-[color-mix(in_srgb,var(--accent)_45%,var(--brand))] to-brand">
            <Clock className="size-24 text-accent-dark" strokeWidth={1.25} />
          </div>
          <div className="flex flex-1 flex-col gap-2 px-6.5 pb-7 pt-6">
            <h3 className="text-h3 text-page">{emergency.title}</h3>
            <p className="text-on-dark-muted">{emergency.text}</p>
            <a href={emergency.phoneHref} className="mt-1 inline-flex min-h-11 items-center font-display text-2xl font-semibold tracking-[-0.02em] underline-offset-4 hover:underline">
              {emergency.phone}
            </a>
            <small className="text-[0.8rem] text-on-dark-muted">{emergency.source}</small>
            <Link href={emergency.link.href} className="mt-auto flex items-center gap-2 pt-3 font-bold text-accent-dark underline-offset-4 hover:underline">
              {emergency.link.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      ) : null}
    </ul>
  );
}
