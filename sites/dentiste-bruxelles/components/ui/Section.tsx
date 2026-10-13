import type { ReactNode } from "react";
import { Container } from "@/core/components/Container";
import { Reveal } from "@/sites/dentiste-bruxelles/components/ui/Reveal";
import { cn } from "@/core/lib/utils";

type Props = { id?: string; labelledBy?: string; tone?: "page" | "white" | "alt"; className?: string; containerClassName?: string; children: ReactNode };

const tones = { page: "", white: "bg-surface", alt: "bg-alt" } as const;

export function Section({ id, labelledBy, tone = "page", className, containerClassName, children }: Props) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-24 md:py-34", tones[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

type HeadProps = { id: string; kicker?: string; title: string; highlight?: string; text?: string; className?: string; as?: "h1" | "h2" };

/** En-tête de section : sur-titre, titre (dont une partie en prune, en gras) et texte d'introduction. */
export function SectionHead({ id, kicker, title, highlight, text, className, as: Tag = "h2" }: HeadProps) {
  return (
    <Reveal className={cn("mb-14 max-w-3xl", className)}>
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <Tag id={id} className={cn("mt-3.5", Tag === "h1" ? "text-h1" : "text-h2")}>
        {title}
        {highlight ? (
          <>
            {" "}
            <b className="font-semibold text-accent">{highlight}</b>
          </>
        ) : null}
      </Tag>
      {text ? <p className="mt-5 text-lead text-muted">{text}</p> : null}
    </Reveal>
  );
}
