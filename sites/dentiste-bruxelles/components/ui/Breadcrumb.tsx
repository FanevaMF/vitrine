import Link from "next/link";
import { ChevronRight, House } from "lucide-react";
import { JsonLd } from "@/core/components/JsonLd";
import { Container } from "@/core/components/Container";
import { breadcrumbJsonLd, type Crumb } from "@/sites/dentiste-bruxelles/lib/seo";

type Props = { label: string; crumbs: Crumb[] };

/** Fil d'Ariane en pastille ; émet aussi le JSON-LD BreadcrumbList. `crumbs` : accueil d'abord, page courante en dernier. */
export function Breadcrumb({ label, crumbs }: Props) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <nav aria-label={label} className="pt-6 text-sm">
        <Container>
          <ol className="inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-full bg-surface p-1 shadow-chip">
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={c.href} className="flex min-w-0 items-center gap-0.5">
                  {last ? (
                    <span aria-current="page" className="inline-flex min-h-9 max-w-[60vw] items-center truncate rounded-full bg-accent-soft px-3.5 font-bold text-accent">
                      {c.label}
                    </span>
                  ) : (
                    <>
                      <Link href={c.href} className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-muted transition-colors duration-(--dur-fast) hover:text-accent">
                        {i === 0 ? <House aria-hidden="true" className="size-4" strokeWidth={1.75} /> : null}
                        {c.label}
                      </Link>
                      <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-muted" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </Container>
      </nav>
    </>
  );
}
