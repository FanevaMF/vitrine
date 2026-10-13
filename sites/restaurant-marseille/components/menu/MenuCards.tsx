import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/sites/restaurant-marseille/components/ui/Card";
import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";
import type { SetMenu } from "@/sites/restaurant-marseille/site.config";

type Props = {
  menus: ReadonlyArray<SetMenu>;
  /** Prix déjà formaté selon le pays, par slug. */
  prices: Record<string, string>;
  perPerson: string;
  href: string;
  linkLabel: string;
};

/** Aperçu des menus (accueil) : nom, prix, disponibilité, description. */
export function MenuCards({ menus, prices, perPerson, href, linkLabel }: Props) {
  return (
    <ul className="grid gap-5 md:grid-cols-3 md:gap-6">
      {menus.map((m, i) => (
        <Reveal as="li" key={m.slug} index={i}>
          <Card interactive className="flex h-full flex-col">
            <h3 className="text-h3 font-display">{m.name}</h3>
            <p className="mt-2">
              <span className="text-3xl font-display text-brand">{prices[m.slug]}</span>{" "}
              <span className="text-sm text-muted">{perPerson}</span>
            </p>
            <p className="mt-1 text-sm font-semibold text-brand-600">{m.availability}</p>
            <p className="mt-4 flex-1 text-muted">{m.description}</p>
            <Link href={`${href}#${m.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-brand-600 underline-offset-4 hover:underline">
              {linkLabel}
              <span className="sr-only"> : {m.name}</span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </Card>
        </Reveal>
      ))}
    </ul>
  );
}
