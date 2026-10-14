import type { ReactNode } from "react";
import { Container } from "@/core/components/Container";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";
import { cn } from "@/core/lib/utils";

type Props = { id?: string; labelledBy?: string; tone?: "page" | "alt" | "ivory"; className?: string; containerClassName?: string; children: ReactNode };

const tones = { page: "", alt: "bg-alt border-y border-line/60", ivory: "on-ivory" } as const;

export function Section({ id, labelledBy, tone = "page", className, containerClassName, children }: Props) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-24 md:py-32", tones[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

type HeadProps = { id: string; kicker?: string; title: string; highlight?: string; text?: string; className?: string; as?: "h1" | "h2"; aside?: ReactNode };

/** En-tête de section : sur-titre doré, titre (dont la fin en italique dorée) et texte ; `aside` à droite (lien, flèches). */
export function SectionHead({ id, kicker, title, highlight, text, className, as: Tag = "h2", aside }: HeadProps) {
  return (
    <div className={cn("mb-14 flex flex-wrap items-end justify-between gap-8", className)}>
      <Reveal className="max-w-3xl">
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <Tag id={id} className={cn("mt-5", Tag === "h1" ? "text-h1" : "text-h2")}>
          {title}
          {highlight ? (
            <>
              {" "}
              <em>{highlight}</em>
            </>
          ) : null}
        </Tag>
        {text ? <p className="mt-5 max-w-xl text-lead text-muted">{text}</p> : null}
      </Reveal>
      {aside ? <Reveal index={2}>{aside}</Reveal> : null}
    </div>
  );
}
