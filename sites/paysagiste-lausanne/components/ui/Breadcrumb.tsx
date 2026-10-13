import Link from "next/link";
import { ChevronRight, House } from "lucide-react";
import { JsonLd } from "@/core/components/JsonLd";
import { Container } from "@/core/components/Container";
import { breadcrumbJsonLd, type Crumb } from "@/sites/paysagiste-lausanne/lib/seo";

type Props = { label: string; crumbs: Crumb[] };

/**
 * Fil d'Ariane en pastille (concept « Courbes de niveau ») : étapes en liens discrets, page courante en pastille
 * de marque. Émet aussi le JSON-LD BreadcrumbList (les pages ne doivent pas le répéter).
 * `crumbs` inclut l'accueil en premier et la page courante en dernier.
 */
export function Breadcrumb({ label, crumbs }: Props) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <nav aria-label={label} className="pb-3 pt-5 text-sm">
        <Container>
          <ol className="inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-(--radius-pill) border border-line bg-surface/70 p-1">
            {crumbs.map((c, i) => {
              const first = i === 0;
              const last = i === crumbs.length - 1;
              return (
                <li key={c.href} className="flex min-w-0 items-center gap-0.5">
                  {last ? (
                    <span aria-current="page" className="inline-flex min-h-9 max-w-[60vw] items-center truncate rounded-(--radius-pill) bg-brand px-3.5 font-semibold text-accent-dark">
                      {c.label}
                    </span>
                  ) : (
                    <>
                      <Link
                        href={c.href}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-(--radius-pill) px-3 font-medium text-muted transition-colors duration-(--dur-fast) hover:bg-alt hover:text-brand"
                      >
                        {first ? <House aria-hidden="true" className="size-4" strokeWidth={1.75} /> : null}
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
