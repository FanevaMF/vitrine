import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/sites/tailleur-luxembourg/components/brand/LogoMark";
import { Container } from "@/core/components/Container";

type Column = { title: string; links: ReadonlyArray<{ label: string; href: string }> };

type Props = {
  name: string;
  sub: string;
  homeHref: string;
  about: string;
  badge?: string;
  columns: ReadonlyArray<Column>;
  contact: { title: string; addressLines: string[]; phoneLabel: string; phoneText: string; phoneHref: string; email: string };
  hoursTitle: string;
  hours: ReactNode;
  ids: string;
  credits: string;
  bottom: string;
};

const linkClass = "inline-flex min-h-11 items-center text-muted transition-colors duration-(--dur-fast) hover:text-ink";
const title = "text-xs font-semibold uppercase tracking-[0.3em] text-accent";

/** Pied de page nuit, nom de l'atelier en filigrane ; le padding bas réserve la hauteur de la barre mobile. */
export function Footer({ name, sub, homeHref, about, badge, columns, contact, hoursTitle, hours, ids, credits, bottom }: Props) {
  return (
    <footer className="overflow-hidden border-t border-accent/25 pb-[calc(var(--mobile-bar-h)+env(safe-area-inset-bottom)+1rem)] pt-18 text-[0.95rem] text-muted lg:pb-10">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_1fr_1fr_1fr]">
          <div>
            <Link href={homeHref} className="inline-flex min-h-11 items-center gap-3 text-ink">
              <LogoMark className="size-10.5" />
              <span className="leading-none">
                <span className="block font-display text-[1.35rem]">{name}</span>
                <span className="mt-1.5 block text-[0.625rem] uppercase tracking-[0.3em] text-muted">{sub}</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs">{about}</p>
            {badge ? <p className="mt-4 inline-block border border-accent/40 px-3 py-1 text-sm text-accent">{badge}</p> : null}
          </div>
          <div>
            <h2 className={title}>{contact.title}</h2>
            <address className="mt-4 not-italic">
              {contact.addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <a href={contact.phoneHref} className={linkClass}>
                <span className="sr-only">{contact.phoneLabel} </span>
                {contact.phoneText}
              </a>
              <br />
              <a href={`mailto:${contact.email}`} className={linkClass}>
                {contact.email}
              </a>
            </address>
            <h2 className={`${title} mt-6`}>{hoursTitle}</h2>
            <div className="mt-2">{hours}</div>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className={title}>{c.title}</h2>
              <ul className="mt-3">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line pt-6 text-sm">
          <span>{ids}</span>
          <span>{credits}</span>
          <span>{bottom}</span>
        </div>
        <p aria-hidden="true" className="mt-12 select-none whitespace-nowrap font-display text-[clamp(3rem,12vw,10rem)] italic leading-none text-ink/8">
          {name}
        </p>
      </Container>
    </footer>
  );
}
