import { Minus, Plus } from "lucide-react";
import { JsonLd } from "@/core/components/JsonLd";

/** Questions fréquentes en <details> natifs (clavier, lecteurs d'écran) + JSON-LD FAQPage du contenu visible. */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-2">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus aria-hidden="true" className="size-5 shrink-0 group-open:hidden" />
            <Minus aria-hidden="true" className="hidden size-5 shrink-0 group-open:block" />
          </summary>
          <p className="max-w-3xl pb-4 text-muted">{item.a}</p>
        </details>
      ))}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
        }}
      />
    </div>
  );
}
