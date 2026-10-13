import { Check, Wrench } from "lucide-react";
import type { CSSProperties } from "react";
import { Button } from "@/sites/plombier-lyon/components/ui/Button";
import { Container } from "@/core/components/Container";
import { MediaFrame } from "@/sites/plombier-lyon/components/ui/MediaFrame";
import type { Img } from "@/sites/plombier-lyon/site.config";

type Props = {
  eyebrow: string;
  title: string;
  /** Mot clé du titre mis en surbrillance (sous-chaîne de `title`). */
  highlight?: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  /** Preuves de confiance séparées par « · ». */
  reassurance: string;
  image: Img;
};

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** Contient l'unique h1 de l'accueil. Cascade CSS pure : le texte n'attend aucun JavaScript. */
export function Hero({ eyebrow, title, highlight, subtitle, primaryCta, secondaryCta, reassurance, image }: Props) {
  const at = highlight ? title.indexOf(highlight) : -1;
  const proofs = reassurance.split("·").map((p) => p.trim()).filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-alt pb-14 pt-10 md:pb-24 md:pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-[34rem] rounded-full bg-accent-soft opacity-80 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 size-[28rem] rounded-full bg-surface opacity-90 blur-3xl" />
      <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p className="hero-in inline-flex rounded-full bg-accent-soft px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-brand" style={step(0)}>
            {eyebrow}
          </p>
          <h1 className="hero-in mt-5 text-hero font-extrabold tracking-tight" style={step(1)}>
            {at >= 0 && highlight ? (
              <>
                {title.slice(0, at)}
                <span className="whitespace-nowrap rounded-lg bg-accent-soft px-2 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">{highlight}</span>
                {title.slice(at + highlight.length)}
              </>
            ) : (
              title
            )}
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lead text-muted" style={step(2)}>
            {subtitle}
          </p>
          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:sm:whitespace-nowrap" style={step(3)}>
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
            <Button href={secondaryCta.href} variant="secondary">
              {secondaryCta.label}
            </Button>
          </div>
          <ul className="hero-in mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-brand" style={step(4)}>
            {proofs.map((p) => (
              <li key={p} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="inline-flex size-5 items-center justify-center rounded-full bg-brand text-white">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-in relative" style={step(3)}>
          <MediaFrame
            image={image}
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/3] rounded-[2rem] shadow-lift lg:aspect-[4/5]"
            fallbackIcon={<Wrench strokeWidth={1.25} />}
          />
        </div>
      </Container>
    </section>
  );
}
