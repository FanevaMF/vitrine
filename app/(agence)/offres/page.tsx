import { Check, Plus } from "lucide-react";
import { Container } from "@/core/components/Container";
import { Button } from "@/sites/agence/components/Button";
import { PageIntro } from "@/sites/agence/components/PageIntro";
import { offersPage as o, ui } from "@/sites/agence/content";
import { buildMetadata } from "@/sites/agence/lib/seo";

export const metadata = buildMetadata({ seo: o.seo, path: "/offres" });

export default function Offres() {
  const lists = [
    { ...o.included, Icon: Check },
    { ...o.options, Icon: Plus },
  ];
  return (
    <>
      <PageIntro crumbs={[{ label: ui.home, href: "/" }, { label: o.eyebrow, href: "/offres" }]} eyebrow={o.eyebrow} title={o.title} lead={o.lead} />
      <section className="py-14 md:py-20">
        <Container className="grid gap-6 lg:grid-cols-3">
          {lists.map(({ title, items, Icon }) => (
            <div key={title} className="rounded-[1.75rem] bg-surface p-7 ring-1 ring-line">
              <h2 className="text-2xl">{title}</h2>
              <ul className="mt-6 space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" strokeWidth={2.25} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="on-dark flex flex-col rounded-[1.75rem] bg-ink p-7 text-white">
            <h2 className="text-2xl text-white">{o.pricing.title}</h2>
            <p className="mt-4 text-on-dark-muted">{o.pricing.text}</p>
            <Button href="/contact" variant="on-dark" className="mt-auto self-start">
              {o.pricing.cta}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
