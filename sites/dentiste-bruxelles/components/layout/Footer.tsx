import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/sites/dentiste-bruxelles/components/brand/LogoMark";
import { Container } from "@/core/components/Container";

type Column = { title: string; links: ReadonlyArray<{ label: string; href: string }> };

type Props = {
  name: string;
  homeHref: string;
  about: string;
  badge?: string;
  columns: ReadonlyArray<Column>;
  contact: { title: string; addressLines: string[]; phoneLabel: string; phoneText: string; phoneHref: string; email: string };
  hoursTitle: string;
  hours: ReactNode;
  garde: { label: string; phone: string; href: string };
  ids: string;
  credits: string;
  bottom: string;
};

const linkClass = "inline-flex min-h-11 items-center text-muted transition-colors duration-(--dur-fast) hover:text-accent";

/** Pied de page clair ; le padding bas réserve la hauteur de la barre mobile (elle ne masque jamais le contenu). */
export function Footer({ name, homeHref, about, badge, columns, contact, hoursTitle, hours, garde, ids, credits, bottom }: Props) {
  return (
    <footer className="pb-[calc(var(--mobile-bar-h)+env(safe-area-inset-bottom)+1rem)] pt-16 text-[0.95rem] lg:pb-24">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1fr_1fr_1fr]">
          <div>
            <Link href={homeHref} className="inline-flex min-h-11 items-center gap-2.5 font-display text-[1.65rem] font-semibold tracking-[-0.05em] text-brand">
              <LogoMark className="size-7" />
              {name.toLocaleLowerCase("fr")}
            </Link>
            <p className="mt-3 max-w-xs text-muted">{about}</p>
            {badge ? <p className="mt-4 inline-block rounded-full bg-accent-soft px-3 py-1 text-sm font-bold text-accent">{badge}</p> : null}
            <address className="mt-6 not-italic text-muted">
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
          </div>
          <div>
            <h2 className="font-display text-lg font-medium">{hoursTitle}</h2>
            <div className="mt-2">{hours}</div>
            <p className="mt-4 text-sm text-muted">{garde.label}</p>
            <a href={garde.href} className="inline-flex min-h-11 items-center font-display text-xl font-semibold text-brand underline-offset-4 hover:underline">
              {garde.phone}
            </a>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="font-display text-lg font-medium">{c.title}</h2>
              <ul className="mt-2">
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
        <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-alt pt-6 text-sm text-muted">
          <span>{ids}</span>
          <span>{credits}</span>
          <span>{bottom}</span>
        </div>
      </Container>
    </footer>
  );
}
