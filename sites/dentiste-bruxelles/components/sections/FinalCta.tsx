import { Button } from "@/sites/dentiste-bruxelles/components/ui/Button";
import { Reveal } from "@/sites/dentiste-bruxelles/components/ui/Reveal";

type Props = { id: string; title: string; highlight: string; text: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } };

/** Appel final sur fond nuit, halos prune et bleu qui dérivent (boucles en pause avec le bouton global). */
export function FinalCta({ id, title, highlight, text, primary, secondary }: Props) {
  return (
    <section aria-labelledby={id} className="px-4 pb-6 sm:px-6">
      <div className="on-dark relative isolate mx-auto max-w-[1400px] overflow-hidden rounded-(--radius-xl) bg-brand px-6 py-24 text-center text-page [contain:paint] md:py-32">
        <span aria-hidden="true" className="halo-1 absolute -left-32 -top-44 -z-10 size-[30rem] rounded-full bg-accent opacity-55 blur-[80px]" />
        <span aria-hidden="true" className="halo-2 absolute -bottom-52 -right-40 -z-10 size-[28rem] rounded-full bg-halo-deep opacity-55 blur-[80px]" />
        <Reveal>
          <h2 id={id} className="text-[clamp(2.6rem,1.4rem+5vw,5.4rem)] leading-none text-page">
            {title} <b className="font-semibold text-accent-dark">{highlight}</b>
          </h2>
        </Reveal>
        <Reveal index={1}>
          <p className="mx-auto mt-5 max-w-xl text-lead text-on-dark-muted">{text}</p>
        </Reveal>
        <Reveal index={2} className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Button href={primary.href} variant="light">
            {primary.label}
          </Button>
          {secondary ? (
            <Button href={secondary.href} variant="link" className="text-page">
              {secondary.label}
            </Button>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
