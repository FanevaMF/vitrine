import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { LogoMark } from "@/sites/paysagiste-lausanne/components/brand/LogoMark";
import { ContourLines } from "@/sites/paysagiste-lausanne/components/scene/ContourLines";
import { Container } from "@/core/components/Container";

type Column = { title: string; links: ReadonlyArray<{ label: string; href: string }> };

type Props = {
  name: string;
  about: string;
  columns: ReadonlyArray<Column>;
  contact: {
    title: string;
    phoneLabel: string;
    phoneText: string;
    phoneHref: string;
    emailLabel: string;
    email: string;
    addressLabel: string;
    addressLines: string[];
  };
  /** Horaires (facultatifs : un artisan sans permanence n'en affiche pas). */
  hoursTitle?: string;
  hours?: ReadonlyArray<{ days: string; hours: string }>;
  /** Bloc facultatif sous les horaires (zone d'intervention, accès…). */
  extra?: { title: string; text: string };
  /** Mention courte facultative sous la présentation (assurance, statut de démo…). */
  badge?: string;
  bottom: string;
  /** "columns" : colonnes de liens sur fond de marque · "editorial" : nom en très grand sur fond clair, liens sur une ligne. */
  layout?: "columns" | "editorial";
  /** Titre de la liste de liens (variante editorial). */
  linksTitle?: string;
};

const linkClass = "inline-flex min-h-11 items-center text-on-dark-muted underline-offset-4 transition-colors duration-(--dur-fast) hover:text-white hover:underline";

/** Le padding bas réserve la hauteur de la barre d'appel mobile (64 px + zone sûre) : elle ne masque jamais le pied de page. */
export function Footer({ name, about, columns, contact, hoursTitle, hours, extra, badge, bottom, layout = "columns", linksTitle }: Props) {
  if (layout === "editorial") {
    const links = columns.flatMap((c) => c.links).filter((l, i, all) => all.findIndex((x) => x.href === l.href) === i);
    const edLink = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
    return (
      <footer className="border-t border-ink bg-page pb-[calc(var(--mobile-bar-h)+env(safe-area-inset-bottom))] text-ink lg:pb-0">
        <Container className="py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
            <p aria-hidden="true" className="footer-wordmark font-display text-[clamp(3rem,1rem+8vw,7.5rem)] uppercase leading-[0.85] tracking-[0.04em] text-brand">
              {name}
            </p>
            <address className="not-italic md:text-right">
              {contact.addressLines.map((line) => (
                <span key={line} className="block">
                  <span className="sr-only">{contact.addressLabel} : </span>
                  {line}
                </span>
              ))}
              <a href={contact.phoneHref} className={`${edLink} font-medium`}>
                <span className="sr-only">{contact.phoneLabel} : </span>
                {contact.phoneText}
              </a>
              <br />
              <a href={`mailto:${contact.email}`} className={`${edLink} text-muted`}>
                <span className="sr-only">{contact.emailLabel} : </span>
                {contact.email}
              </a>
            </address>
          </div>

          <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
            {hours?.length ? (
              <div>
                <h2 className="eyebrow font-sans text-brand">{hoursTitle}</h2>
                <dl className="mt-3 space-y-1 text-sm">
                  {hours.map((h) => (
                    <div key={h.days}>
                      <dt className="inline font-medium">{h.days} : </dt>
                      <dd className="inline text-muted">{h.hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
            <div>
              <h2 className="eyebrow font-sans text-brand">{name}</h2>
              <p className="mt-3 text-sm text-muted">{about}</p>
              {extra ? <p className="mt-3 text-sm text-muted">{extra.text}</p> : null}
            </div>
            <nav aria-labelledby="footer-links">
              <h2 id="footer-links" className="eyebrow font-sans text-brand">
                {linksTitle ?? contact.title}
              </h2>
              <ul className="mt-1 text-sm">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={edLink}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
        <div className="border-t border-line py-5 text-sm text-muted">
          <Container className="flex flex-col gap-2 md:flex-row md:justify-between">
            <span>{bottom}</span>
            {badge ? <span>{badge}</span> : null}
          </Container>
        </div>
      </footer>
    );
  }

  return (
    <footer className="on-dark relative mt-16 overflow-hidden rounded-t-[2.5rem] bg-brand pb-[calc(var(--mobile-bar-h)+env(safe-area-inset-bottom))] text-white lg:pb-0">
      <ContourLines className="contour-drift pointer-events-none absolute -left-40 -top-40 w-[52rem] max-w-none text-white opacity-[0.07]" />
      <Container className="relative grid gap-12 py-14 md:grid-cols-2 md:py-20 lg:grid-cols-[1.3fr_repeat(2,0.8fr)_1.2fr]">
        <div>
          <p className="flex items-center gap-3 text-2xl font-display">
            <LogoMark className="size-11 shrink-0" bg="var(--accent-on-dark)" fg="var(--brand)" />
            {name}
          </p>
          <p className="mt-4 text-on-dark-muted">{about}</p>
          {badge ? (
            <p className="mt-5 inline-flex items-start gap-2 rounded-2xl border border-white/20 px-4 py-3 text-sm text-on-dark-muted">
              <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-on-dark-muted" strokeWidth={1.75} />
              {badge}
            </p>
          ) : null}
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-labelledby={`footer-${col.title}`}>
            <h2 id={`footer-${col.title}`} className="mb-3 text-lg font-display text-white">
              {col.title}
            </h2>
            <ul>
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="mb-3 text-lg font-display text-white">{contact.title}</h2>
          <address className="space-y-1 not-italic">
            <p>
              <span className="sr-only">{contact.phoneLabel} : </span>
              <a href={contact.phoneHref} className={`${linkClass} gap-2 font-semibold !text-white`}>
                <Phone aria-hidden="true" className="size-4 text-accent-dark" />
                {contact.phoneText}
              </a>
            </p>
            <p>
              <span className="sr-only">{contact.emailLabel} : </span>
              <a href={`mailto:${contact.email}`} className={`${linkClass} gap-2`}>
                <Mail aria-hidden="true" className="size-4" />
                {contact.email}
              </a>
            </p>
            <p className="flex items-start gap-2 text-on-dark-muted">
              <MapPin aria-hidden="true" className="mt-1.5 size-4 shrink-0" />
              <span>
                <span className="sr-only">{contact.addressLabel} : </span>
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </p>
          </address>
          {hours?.length ? (
            <>
              <h3 className="mt-6 inline-flex items-center gap-2 font-display text-white">
                <Clock aria-hidden="true" className="size-4" />
                {hoursTitle}
              </h3>
              <ul className="mt-1 text-sm text-on-dark-muted">
                {hours.map((h) => (
                  <li key={h.days}>
                    {h.days} : {h.hours}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {extra ? (
            <>
              <h3 className="mt-5 font-display text-white">{extra.title}</h3>
              <p className="text-sm text-on-dark-muted">{extra.text}</p>
            </>
          ) : null}
        </div>
      </Container>
      <div className="border-t border-white/15 py-5 text-center text-sm text-on-dark-muted">
        <Container>{bottom}</Container>
      </div>
    </footer>
  );
}
