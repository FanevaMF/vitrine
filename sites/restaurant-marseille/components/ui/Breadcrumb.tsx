import Link from "next/link";
import { JsonLd } from "@/core/components/JsonLd";
import { Container } from "@/core/components/Container";
import { breadcrumbJsonLd, type Crumb } from "@/sites/restaurant-marseille/lib/seo";

type Props = { label: string; crumbs: Crumb[] };

/** `crumbs` inclut l'accueil en premier et la page courante en dernier. */
export function Breadcrumb({ label, crumbs }: Props) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <nav aria-label={label} className="border-b border-line bg-page py-2 text-sm">
        <Container>
          <ol className="flex flex-wrap items-center gap-x-2">
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={c.href} className="flex items-center gap-x-2">
                  {last ? (
                    <span aria-current="page" className="font-semibold text-brand">
                      {c.label}
                    </span>
                  ) : (
                    <>
                      <Link href={c.href} className="inline-flex min-h-11 items-center text-brand-600 underline underline-offset-2 hover:text-brand">
                        {c.label}
                      </Link>
                      <span aria-hidden="true" className="text-muted">/</span>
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
