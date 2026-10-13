import Image from "next/image";
import { Container } from "@/core/components/Container";
import { Button } from "@/sites/paysagiste-lausanne/components/ui/Button";
import { ContourLines } from "@/sites/paysagiste-lausanne/components/scene/ContourLines";
import { PlantSprig } from "@/sites/paysagiste-lausanne/components/scene/PlantSprig";
import { TerraceScene } from "@/sites/paysagiste-lausanne/components/scene/TerraceScene";
import { RotatingBadge } from "@/sites/paysagiste-lausanne/components/sections/RotatingBadge";
import { imageAvailable } from "@/sites/paysagiste-lausanne/lib/images";
import type { Img } from "@/sites/paysagiste-lausanne/lib/types";

type Props = {
  eyebrow: string;
  title: string;
  /** Mot clé du titre mis en valeur (sous-chaîne de `title`). */
  highlight?: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  reassurance: string;
  image: Img;
  specimen: { caption: string; latin: string; common: string; details: ReadonlyArray<{ label: string; value: string }> };
  badge: { text: string; pause: string; play: string };
};

/**
 * Hero « planche d'herbier » (V36) : une planche scotchée se pose, la scène en terrasses se dévoile par bandes,
 * une plante se dessine et son étiquette donne le nom latin. Photo `image` si le fichier existe, sinon scène dessinée.
 * Sans animation (mouvement réduit) : planche posée, bandes absentes, plante complète. Le LCP n'attend aucune animation.
 */
export function HeroHerbier({ eyebrow, title, highlight, subtitle, primaryCta, secondaryCta, reassurance, image, specimen, badge }: Props) {
  const at = highlight ? title.indexOf(highlight) : -1;
  const heading =
    at >= 0 && highlight ? (
      <>
        {title.slice(0, at)}
        <em className="font-light text-brand-600 [font-stretch:75%]">{highlight}</em>
        {title.slice(at + highlight.length)}
      </>
    ) : (
      title
    );

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-16">
      <ContourLines className="contour-drift pointer-events-none absolute -right-48 -top-32 w-[56rem] max-w-none text-line opacity-60" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="hero-in eyebrow text-brand-600" style={{ "--i": 0 } as React.CSSProperties}>
            {eyebrow}
          </p>
          <h1 id="hero-title" className="hero-in mt-5 text-[clamp(2.9rem,7.6vw,6.6rem)] leading-[0.95] font-display" style={{ "--i": 1 } as React.CSSProperties}>
            {heading}
          </h1>
          <p className="hero-in mt-7 max-w-xl text-lead text-muted" style={{ "--i": 2 } as React.CSSProperties}>
            {subtitle}
          </p>
          <div className="hero-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ "--i": 3 } as React.CSSProperties}>
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="ghost" className="!px-0 font-semibold underline decoration-2">
                {secondaryCta.label} ↗
              </Button>
            ) : null}
          </div>
          <p className="hero-in mt-8 max-w-xl text-sm text-muted" style={{ "--i": 4 } as React.CSSProperties}>
            {reassurance}
          </p>
        </div>

        <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="sheet relative rounded-(--radius-soft) border border-line bg-surface p-4 pb-5 sm:p-5 sm:pb-6">
            <span aria-hidden="true" className="tape tape-left" />
            <span aria-hidden="true" className="tape tape-right" />
            <div className="arch relative aspect-[4/5] overflow-hidden bg-alt">
              {imageAvailable(image.src) ? (
                <Image src={image.src} alt={image.alt} fill priority sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
              ) : (
                <TerraceScene label={image.alt} className="absolute inset-0 size-full" />
              )}
              <PlantSprig className="absolute bottom-3 right-4 h-[72%] drop-shadow-[0_2px_6px_rgba(20,48,42,0.35)] [--plant-bloom-light:#E8F9B8] [--plant-bloom:var(--accent)] [--plant-leaf:#F4F7EE] [--plant-stem:#F4F7EE] [--plant-vein:var(--brand-600)]" />
              <div aria-hidden="true" className="strata absolute inset-0 grid grid-rows-4">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <figcaption className="mt-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-t border-brand pt-3">
              <span>
                <span className="eyebrow block text-muted">{specimen.caption}</span>
                <span lang="la" className="block text-xl italic text-brand">
                  {specimen.latin}
                </span>
                <span className="block text-sm text-muted">{specimen.common}</span>
              </span>
              <dl className="text-right text-sm">
                {specimen.details.map((d) => (
                  <div key={d.label}>
                    <dt className="inline text-muted">{d.label} : </dt>
                    <dd className="inline font-semibold text-brand">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </figcaption>
          </div>
          <RotatingBadge text={badge.text} pause={badge.pause} play={badge.play} className="absolute -right-3 -top-7 size-28 sm:-right-6 sm:size-32" />
        </figure>
      </Container>
    </section>
  );
}
