import { Button } from "@/sites/restaurant-marseille/components/ui/Button";
import { Container } from "@/core/components/Container";
import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";

type Props = {
  id: string;
  title: string;
  text: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

/** Fond marine : bouton principal en accent clair (texte de marque), contrastes calculés dans site.config.ts. */
export function FinalCta({ id, title, text, primaryCta, secondaryCta }: Props) {
  return (
    <section aria-labelledby={id} className="on-dark relative overflow-hidden bg-brand py-16 text-white md:py-28">
      <div aria-hidden="true" className="decor-blob pointer-events-none absolute -right-24 -top-32 size-[28rem] rounded-(--radius-pill) bg-brand-600 opacity-60 blur-3xl" />
      <div aria-hidden="true" className="decor-blob pointer-events-none absolute -bottom-40 -left-20 size-[24rem] rounded-(--radius-pill) bg-brand-600 opacity-40 blur-3xl" />
      <Container className="relative text-center">
        <Reveal>
          <h2 id={id} className="mx-auto max-w-3xl text-h2 font-display text-white">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lead text-on-dark-muted">{text}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={primaryCta.href} tone="dark">
              {primaryCta.label}
            </Button>
            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="secondary" tone="dark">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
