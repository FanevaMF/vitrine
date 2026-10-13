import type { AllergenCode } from "@/sites/restaurant-marseille/site.config";

type Props = {
  codes: ReadonlyArray<AllergenCode>;
  labels: Record<AllergenCode, string>;
  title: string;
  none: string;
};

/** Allergènes d'un plat en texte (lisible par tous, sans dépendre d'une couleur ou d'un pictogramme). */
export function Allergens({ codes, labels, title, none }: Props) {
  return (
    <p className="mt-1 text-sm text-muted">
      <span className="font-semibold">{title} :</span> {codes.length > 0 ? codes.map((c) => labels[c]).join(", ") : none}
    </p>
  );
}
