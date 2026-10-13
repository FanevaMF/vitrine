import { Container } from "@/core/components/Container";
import { Button } from "@/sites/agence/components/Button";
import { PageIntro } from "@/sites/agence/components/PageIntro";
import { Steps } from "@/sites/agence/components/Steps";
import { home, methodPage as m, steps, ui } from "@/sites/agence/content";
import { buildMetadata } from "@/sites/agence/lib/seo";

export const metadata = buildMetadata({ seo: m.seo, path: "/methode" });

export default function Methode() {
  return (
    <>
      <PageIntro crumbs={[{ label: ui.home, href: "/" }, { label: m.eyebrow, href: "/methode" }]} eyebrow={m.eyebrow} title={m.title} lead={m.lead} />
      <section className="py-14 md:py-20">
        <Container>
          <Steps items={steps} detailed />
          <p className="mt-8 max-w-2xl text-muted">{m.durations}</p>
          <Button href="/contact" className="mt-10">
            {home.final.cta}
          </Button>
        </Container>
      </section>
    </>
  );
}
