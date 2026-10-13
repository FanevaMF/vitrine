import { Container } from "@/core/components/Container";

/** Bandeau de preuves sur fond de marque : une courte liste, sans chiffre inventé. */
export function ProofBand({ items }: { items: ReadonlyArray<string> }) {
  return (
    <div className="on-dark bg-brand text-white">
      <Container>
        <ul className="flex flex-wrap items-center justify-between gap-x-10 gap-y-3 py-5 font-medium">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <span aria-hidden="true" className="size-2.5 rounded-[50%_50%_50%_0] bg-accent-dark" />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
