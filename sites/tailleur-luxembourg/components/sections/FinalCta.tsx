import { Container } from "@/core/components/Container";
import { Button } from "@/sites/tailleur-luxembourg/components/ui/Button";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";

type Link = { label: string; href: string };
type Props = { id: string; kicker: string; title: string; highlight: string; text: string; primary: Link; secondary: Link };

/** Appel final centré, autour d'un anneau de couture qui tourne lentement (décor, en pause avec le bouton global). */
export function FinalCta({ id, kicker, title, highlight, text, primary, secondary }: Props) {
  return (
    <section aria-labelledby={id} className="relative overflow-hidden py-32 text-center md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(760px,130vw)] -translate-x-1/2 -translate-y-1/2">
        <svg viewBox="0 0 400 400" className="spin-slow size-full [--t:60s]">
          <circle cx="200" cy="200" r="196" fill="none" stroke="var(--accent)" strokeOpacity=".3" strokeDasharray="8 6" />
          <circle cx="200" cy="200" r="150" fill="none" stroke="var(--accent)" strokeOpacity=".14" />
          <circle cx="200" cy="4" r="4" fill="var(--accent)" />
        </svg>
      </div>
      <Container className="relative">
        <Reveal>
          <p className="kicker">{kicker}</p>
          <h2 id={id} className="mx-auto mt-6 max-w-4xl text-[clamp(2.6rem,1.4rem+5vw,6rem)] leading-[1.02]">
            {title} <em>{highlight}</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lead text-muted">{text}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3.5">
            <Button href={primary.href}>{primary.label}</Button>
            <Button href={secondary.href} variant="ghost">
              {secondary.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
