import type { ReactNode } from "react";
import { Container } from "@/core/components/Container";
import { Breadcrumb, type Crumb } from "@/sites/agence/components/Breadcrumb";

/** En-tête des pages intérieures : fil d'Ariane, sur-titre, h1 (le seul de la page), introduction. */
export function PageIntro({ crumbs, eyebrow, title, lead, children }: { crumbs: Crumb[]; eyebrow?: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="border-b border-line bg-page">
      <Container className="py-10 md:py-16">
        <Breadcrumb items={crumbs} />
        {eyebrow ? <p className="eyebrow mt-8">{eyebrow}</p> : null}
        <h1 className="text-h1 mt-3 max-w-4xl">{title}</h1>
        {lead ? <p className="text-lead mt-5 max-w-2xl text-muted">{lead}</p> : null}
        {children}
      </Container>
    </section>
  );
}
