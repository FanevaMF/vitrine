import { Check } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/sites/restaurant-marseille/components/ui/Button";
import { Container } from "@/core/components/Container";
import { MediaFrame } from "@/sites/restaurant-marseille/components/ui/MediaFrame";
import type { Img } from "@/sites/restaurant-marseille/site.config";

type Props = {
  /**
   * "split" : texte et photo côte à côte · "immersive" : photo plein écran, texte centré sur voile sombre ·
   * "editorial" : photo plein écran avec le nom en très grand, texte et boutons dans une bande en dessous ·
   * "horizon" : photo plein écran qui se resserre en tableau au défilement, lettres du nom qui montent une à une.
   */
  variant?: "split" | "immersive" | "editorial" | "horizon";
  /** Variante horizon : indication de défilement (décorative). */
  scrollCue?: string;
  /** Nom affiché en très grand (variante editorial), placé dans le h1 avant le titre. */
  wordmark?: string;
  eyebrow: string;
  title: string;
  /** Mot clé du titre mis en valeur (sous-chaîne de `title`). */
  highlight?: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** Preuves de confiance séparées par « · ». */
  reassurance: string;
  image: Img;
  /** Icône décorative du visuel de repli (tant que la photo manque). */
  fallbackIcon?: ReactNode;
};

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** Titre avec le mot clé mis en valeur : surligné (split) ou en italique (immersive). */
function Title({ title, highlight, variant }: { title: string; highlight?: string; variant: "split" | "immersive" | "editorial" | "horizon" }) {
  const at = highlight ? title.indexOf(highlight) : -1;
  if (at < 0 || !highlight) return <>{title}</>;
  const mark =
    variant !== "split" ? (
      <em className="italic">{highlight}</em>
    ) : (
      <span className="whitespace-nowrap rounded-lg bg-accent-soft px-2 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">{highlight}</span>
    );
  return (
    <>
      {title.slice(0, at)}
      {mark}
      {title.slice(at + highlight.length)}
    </>
  );
}

/** Contient l'unique h1 de l'accueil. Cascade CSS pure : le texte n'attend aucun JavaScript. */
export function Hero({ variant = "split", wordmark, scrollCue, eyebrow, title, highlight, subtitle, primaryCta, secondaryCta, reassurance, image, fallbackIcon }: Props) {
  const proofs = reassurance.split("·").map((p) => p.trim()).filter(Boolean);

  if (variant === "horizon") {
    const name = wordmark ?? title;
    /** Lettres du nom, chacune derrière son masque (décoratif : le texte complet est dans le h1 pour les lecteurs d'écran). */
    const letters = (
      <span aria-hidden="true" className="block text-[clamp(3.25rem,0.5rem+11vw,10rem)] uppercase leading-none tracking-[0.06em]">
        {Array.from(name).map((ch, i) => (
          <span key={`${ch}-${i}`} className="mask-line inline-block">
            <span className="mask-line-in inline-block" style={{ "--i": i } as CSSProperties}>
              {ch === " " ? "\u00A0" : ch}
            </span>
          </span>
        ))}
      </span>
    );
    /** Uniquement des <span> : le bloc clair est placé dans le h1 (contenu de phrasé seulement). */
    const textBlock = (dark: boolean) => (
      <Container as="span" className="block text-center">
        <span className={`eyebrow block ${dark ? "text-muted" : "text-white"}`}>{eyebrow}</span>
        <span className="mt-3 block font-display">{letters}</span>
        <span className={`mt-2 block font-display text-h3 md:text-h2 ${dark ? "text-brand" : "text-white"}`}>
          <Title title={title} highlight={highlight} variant="horizon" />
        </span>
      </Container>
    );
    return (
      <section className="relative">
        {/* Zone de défilement (.horizon, haute) et scène collante : au défilement, la photo se resserre en tableau (transform) et le texte clair laisse place au texte foncé (opacity). */}
        <div className="horizon">
        <div className="horizon-stage sticky top-(--header-h) h-[calc(100svh-var(--header-h))] min-h-[32rem] overflow-hidden bg-page">
          <div className="horizon-frame absolute inset-0 overflow-hidden bg-brand">
            <MediaFrame image={image} priority sizes="100vw" className="h-full w-full" imageClassName="hero-zoom" />
            {/* Voile du côté du texte clair (haut sur mobile, bas sur ordinateur) : brand ≥ 70 % → blanc lisible (≥ 7:1). */}
            <div aria-hidden="true" className="horizon-veil absolute inset-0 bg-gradient-to-b from-brand/85 from-10% via-brand/70 via-45% to-brand/0 lg:bg-gradient-to-t lg:via-40%" />
          </div>
          <h1 className="horizon-light on-dark absolute inset-x-0 top-0 pt-14 text-white lg:bottom-0 lg:top-auto lg:pb-14 lg:pt-0">
            <span className="sr-only">
              {name} — {title}
            </span>
            <span aria-hidden="true" className="block">
              {textBlock(false)}
            </span>
          </h1>
          <div aria-hidden="true" className="horizon-dark absolute inset-x-0 bottom-0 pb-[calc(var(--mobile-bar-h)+env(safe-area-inset-bottom)+1.5rem)] text-brand lg:pb-14">
            {textBlock(true)}
          </div>
          {scrollCue ? (
            <p aria-hidden="true" className="horizon-cue eyebrow absolute right-4 top-1/2 hidden -translate-y-1/2 rotate-90 text-white md:block">
              {scrollCue}
            </p>
          ) : null}
        </div>
        </div>
        <Container className="grid gap-8 border-b border-line py-10 md:grid-cols-[1.2fr_1fr] md:items-end md:py-14">
          <div>
            <p className="max-w-xl text-lead text-muted">{subtitle}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {proofs.map((p, i) => (
                <li key={p} className="inline-flex items-center gap-6">
                  {i > 0 ? <span aria-hidden="true" className="h-3 w-px bg-current opacity-50" /> : null}
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end [&>a]:sm:whitespace-nowrap">
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="secondary">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        </Container>
      </section>
    );
  }

  if (variant === "editorial") {
    return (
      <section className="relative">
        <div className="on-dark relative isolate flex min-h-[calc(88svh-var(--header-h))] items-end overflow-hidden bg-brand text-white md:min-h-[40rem]">
          {/* Parallaxe au défilement (hero-parallax) et zoom lent à l'ouverture (hero-zoom) : transform seul, photo affichée d'emblée. */}
          <div className="hero-parallax absolute inset-0 -z-20">
            <MediaFrame image={image} priority sizes="100vw" className="h-full w-full" imageClassName="hero-zoom" />
          </div>
          {/* Voile dégradé : sur le tiers bas (texte), brand ≥ 70 % → blanc lisible (≥ 7:1) même sur une photo très claire. */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-brand/85 from-10% via-brand/70 via-45% to-brand/15" />
          <Container className="pb-8 pt-24 md:pb-12">
            <p className="hero-in eyebrow text-white" style={step(0)}>
              {eyebrow}
            </p>
            {/* Chaque ligne monte derrière un masque (mask-line) : texte présent dans le HTML, seul transform est animé. */}
            <h1 className="mt-4 font-display text-white">
              {wordmark ? (
                <span className="mask-line block text-[clamp(3.5rem,1rem+11vw,10rem)] uppercase leading-[0.95] tracking-[0.04em]">
                  <span className="mask-line-in block" style={step(1)}>
                    {wordmark}
                  </span>
                </span>
              ) : null}
              <span className={`mask-line ${wordmark ? "mt-3 block text-h2 md:mt-5" : "block text-hero"}`}>
                <span className="mask-line-in block" style={step(3)}>
                  <Title title={title} highlight={highlight} variant="editorial" />
                </span>
              </span>
            </h1>
          </Container>
        </div>
        <Container className="grid gap-8 border-b border-line py-10 md:grid-cols-[1.2fr_1fr] md:items-end md:py-14">
          <div className="hero-in" style={step(2)}>
            <p className="max-w-xl text-lead text-muted">{subtitle}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {proofs.map((p, i) => (
                <li key={p} className="inline-flex items-center gap-6">
                  {i > 0 ? <span aria-hidden="true" className="h-3 w-px bg-current opacity-50" /> : null}
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-in flex flex-col gap-3 sm:flex-row md:justify-end [&>a]:sm:whitespace-nowrap" style={step(3)}>
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="secondary">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        </Container>
      </section>
    );
  }

  if (variant === "immersive") {
    return (
      <section className="on-dark relative isolate flex min-h-[calc(100svh-var(--header-h))] items-center overflow-hidden bg-brand py-20 text-white md:min-h-[44rem]">
        <div className="absolute inset-0 -z-20">
          <MediaFrame image={image} priority sizes="100vw" className="h-full w-full" />
        </div>
        {/* Voile sombre : garantit le contraste du texte quelle que soit la photo (brand à 70 % minimum). */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-brand/70 via-brand/70 to-brand/90" />
        <Container className="text-center">
          <p className="hero-in eyebrow text-accent-dark" style={step(0)}>
            {eyebrow}
          </p>
          <h1 className="hero-in mx-auto mt-6 max-w-4xl text-hero font-display text-white" style={step(1)}>
            <Title title={title} highlight={highlight} variant="immersive" />
          </h1>
          <p className="hero-in mx-auto mt-6 max-w-2xl text-lead text-on-dark-muted" style={step(2)}>
            {subtitle}
          </p>
          <div className="hero-in mt-10 flex flex-col justify-center gap-3 sm:flex-row" style={step(3)}>
            <Button href={primaryCta.href} tone="dark">
              {primaryCta.label}
            </Button>
            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="secondary" tone="dark">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
          <ul className="hero-in mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-on-dark-muted" style={step(4)}>
            {proofs.map((p, i) => (
              <li key={p} className="inline-flex items-center gap-6">
                {i > 0 ? <span aria-hidden="true" className="h-3 w-px bg-current opacity-50" /> : null}
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-alt pb-14 pt-10 md:pb-24 md:pt-16">
      <div aria-hidden="true" className="decor-blob pointer-events-none absolute -right-32 -top-32 size-[34rem] rounded-(--radius-pill) bg-accent-soft opacity-80 blur-3xl" />
      <div aria-hidden="true" className="decor-blob pointer-events-none absolute -bottom-40 -left-24 size-[28rem] rounded-(--radius-pill) bg-surface opacity-90 blur-3xl" />
      <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p className="hero-in eyebrow inline-flex rounded-(--radius-pill) bg-accent-soft px-4 py-1.5 text-brand" style={step(0)}>
            {eyebrow}
          </p>
          <h1 className="hero-in mt-5 text-hero font-display" style={step(1)}>
            <Title title={title} highlight={highlight} variant="split" />
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lead text-muted" style={step(2)}>
            {subtitle}
          </p>
          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap [&>a]:sm:whitespace-nowrap" style={step(3)}>
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="secondary">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
          <ul className="hero-in mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-brand" style={step(4)}>
            {proofs.map((p) => (
              <li key={p} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="inline-flex size-5 items-center justify-center rounded-(--radius-pill) bg-brand text-white">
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
            className="aspect-[4/3] rounded-(--radius-media) shadow-lift lg:aspect-[4/5]"
            fallbackIcon={fallbackIcon}
          />
        </div>
      </Container>
    </section>
  );
}
