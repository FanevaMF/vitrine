import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PlateArt } from "@/sites/paysagiste-lausanne/components/scene/PlateArt";
import { MediaFrame } from "@/sites/paysagiste-lausanne/components/ui/MediaFrame";
import type { Img } from "@/sites/paysagiste-lausanne/lib/types";
import { Reveal } from "@/sites/paysagiste-lausanne/components/ui/Reveal";
import type { ServiceId } from "@/sites/paysagiste-lausanne/site.config";

type Item = { id: ServiceId; href: string; name: string; summary: string; latin: string; image: Img };
type Props = { items: ReadonlyArray<Item>; plateLabel: string };

/**
 * « Les planches de l'atelier » (V36) : chaque prestation est un spécimen d'herbier — ruban adhésif, dessin, numéro de
 * planche, nom en français et nom latin décoratif. Utilisé sur l'accueil et sur la page des prestations.
 */
export function ServiceCards({ items, plateLabel }: Props) {
  return (
    <ul className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s, i) => (
        <Reveal as="li" key={s.id} index={Math.min(i, 5)}>
          <Link href={s.href} className="plate group relative block h-full rounded-(--radius-soft) border border-line bg-surface p-5 pt-7">
            <span aria-hidden="true" className="tape tape-top" />
            <MediaFrame
              image={s.image}
              sizes="(min-width:1024px) 22rem, (min-width:640px) 45vw, 90vw"
              className="aspect-[4/3] rounded-(--radius-soft)"
              imageClassName="group-hover:scale-105"
              fallbackIcon={<PlateArt id={s.id} className="size-full text-brand" />}
            />
            <p className="eyebrow mt-4 text-muted">
              {plateLabel} {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-1 text-h3 font-display leading-tight">{s.name}</h3>
            <p lang="la" className="text-sm italic text-muted">
              {s.latin}
            </p>
            <p className="mt-3 text-muted">{s.summary}</p>
            <ArrowUpRight aria-hidden="true" className="absolute right-4 top-6 size-6 text-brand-600 opacity-0 transition-[opacity,transform] duration-(--dur-base) ease-(--ease-out) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
