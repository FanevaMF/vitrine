import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/core/components/JsonLd";
import { absoluteUrl } from "@/sites/agence/url";

export type Crumb = { label: string; href: string };

/** Fil d'Ariane (pages de niveau 2 et plus) ; le JSON-LD BreadcrumbList est émis ici, une seule fois. */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1 text-muted">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.href} className="inline-flex items-center gap-1">
              {last ? (
                <span aria-current="page" className="font-semibold text-ink">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link href={item.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">
                    {item.label}
                  </Link>
                  <ChevronRight aria-hidden="true" className="size-4" />
                </>
              )}
            </li>
          );
        })}
      </ol>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.label, item: absoluteUrl(item.href) })),
        }}
      />
    </nav>
  );
}
