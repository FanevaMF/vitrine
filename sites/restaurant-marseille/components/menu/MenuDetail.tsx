import { Leaf } from "lucide-react";
import { Allergens } from "@/sites/restaurant-marseille/components/menu/Allergens";
import { Card } from "@/sites/restaurant-marseille/components/ui/Card";
import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";
import type { AllergenCode, SetMenu } from "@/sites/restaurant-marseille/site.config";

type Labels = {
  perPerson: string;
  pairingLabel: string;
  vegetarianLabel: string;
  vegetarianOnRequestLabel: string;
  allergensLabel: string;
  noAllergens: string;
};

type Props = {
  menu: SetMenu;
  price: string;
  pairingPrice?: string;
  labels: Labels;
  allergenLabels: Record<AllergenCode, string>;
  index: number;
};

/** Un menu complet (page carte) : plats dans l'ordre de service, allergènes, accord mets et vins. */
export function MenuDetail({ menu, price, pairingPrice, labels, allergenLabels, index }: Props) {
  const titleId = `${menu.slug}-title`;
  return (
    <Reveal index={index}>
      <Card className="p-6 md:p-10">
        <section id={menu.slug} aria-labelledby={titleId} className="scroll-mt-28">
          <header className="flex flex-col gap-3 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id={titleId} className="text-h2 font-display">
                {menu.name}
              </h2>
              <p className="mt-1 font-semibold text-brand-600">{menu.availability}</p>
            </div>
            <p className="shrink-0">
              <span className="text-4xl font-display text-brand">{price}</span>{" "}
              <span className="text-muted">{labels.perPerson}</span>
            </p>
          </header>
          <p className="mt-6 max-w-2xl text-lead text-muted">{menu.description}</p>
          <ol className="mt-8 space-y-6">
            {menu.courses.map((c) => (
              <li key={c.name} className="border-l-2 border-accent-soft pl-5">
                <p className="text-xl font-display text-brand md:text-2xl">
                  {c.name}
                  {c.vegetarian ? (
                    <span className="ml-2 inline-flex translate-y-[-2px] items-center gap-1 rounded-(--radius-pill) bg-accent-soft px-2.5 py-0.5 align-middle font-sans text-xs font-semibold text-brand">
                      <Leaf aria-hidden="true" className="size-3.5" />
                      {labels.vegetarianLabel}
                    </span>
                  ) : null}
                </p>
                {c.description ? <p className="mt-1 text-muted">{c.description}</p> : null}
                <Allergens codes={c.allergens} labels={allergenLabels} title={labels.allergensLabel} none={labels.noAllergens} />
              </li>
            ))}
          </ol>
          {menu.pairing || menu.vegetarianOnRequest ? (
            <ul className="mt-8 space-y-2 border-t border-line pt-6">
              {menu.pairing ? (
                <li>
                  <span className="font-semibold text-brand">{labels.pairingLabel} :</span> {menu.pairing.label}, {pairingPrice}
                </li>
              ) : null}
              {menu.vegetarianOnRequest ? (
                <li className="inline-flex items-center gap-2 text-brand">
                  <Leaf aria-hidden="true" className="size-4 text-brand-600" />
                  {labels.vegetarianOnRequestLabel}
                </li>
              ) : null}
            </ul>
          ) : null}
        </section>
      </Card>
    </Reveal>
  );
}
