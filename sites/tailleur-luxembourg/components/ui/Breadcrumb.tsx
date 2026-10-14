import Link from "next/link";
import { JsonLd } from "@/core/components/JsonLd";
import { Container } from "@/core/components/Container";
import { breadcrumbJsonLd, type Crumb } from "@/sites/tailleur-luxembourg/lib/seo";

type Props = { label: string; crumbs: Crumb[] };

/** Fil d'Ariane discret, séparé par des points de couture ; émet aussi le JSON-LD BreadcrumbList. */
export function Breadcrumb({ label, crumbs }: Props) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <nav aria-label={label} className="pt-8 text-sm">
        <Container>
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={c.href} className="flex min-w-0 items-center gap-3">
                  {last ? (
                    <span aria-current="page" className="truncate text-accent">
                      {c.label}
                    </span>
                  ) : (
                    <>
                      <Link href={c.href} className="inline-flex min-h-11 items-center transition-colors duration-(--dur-fast) hover:text-ink">
                        {c.label}
                      </Link>
                      <span aria-hidden="true" className="h-px w-5 bg-[repeating-linear-gradient(90deg,var(--accent)_0_3px,transparent_3px_6px)]" />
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
