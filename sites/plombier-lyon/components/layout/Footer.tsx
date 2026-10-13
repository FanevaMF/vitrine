import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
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
  hoursTitle: string;
  hours: ReadonlyArray<{ days: string; hours: string }>;
  areaTitle: string;
  areaSummary: string;
  insurance: string;
  bottom: string;
};

const linkClass = "inline-flex min-h-11 items-center text-on-dark-muted underline-offset-4 transition-colors duration-(--dur-fast) hover:text-white hover:underline";

/** Le padding bas réserve la hauteur de la barre d'appel mobile (64 px + zone sûre) : elle ne masque jamais le pied de page. */
export function Footer({ name, about, columns, contact, hoursTitle, hours, areaTitle, areaSummary, insurance, bottom }: Props) {
  return (
    <footer className="on-dark bg-brand pb-[calc(var(--mobile-bar-h)+env(safe-area-inset-bottom))] text-white lg:pb-0">
      <Container className="grid gap-12 py-14 md:grid-cols-2 md:py-20 lg:grid-cols-[1.3fr_repeat(2,0.8fr)_1.2fr]">
        <div>
          <p className="font-heading text-2xl font-extrabold">{name}</p>
          <p className="mt-4 text-on-dark-muted">{about}</p>
          <p className="mt-5 inline-flex items-start gap-2 rounded-2xl border border-white/20 px-4 py-3 text-sm text-on-dark-muted">
            <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-on-dark-muted" strokeWidth={1.75} />
            {insurance}
          </p>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-labelledby={`footer-${col.title}`}>
            <h2 id={`footer-${col.title}`} className="mb-3 text-lg font-bold text-white">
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
          <h2 className="mb-3 text-lg font-bold text-white">{contact.title}</h2>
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
          <h3 className="mt-6 inline-flex items-center gap-2 font-bold text-white">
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
          <h3 className="mt-5 font-bold text-white">{areaTitle}</h3>
          <p className="text-sm text-on-dark-muted">{areaSummary}</p>
        </div>
      </Container>
      <div className="border-t border-white/15 py-5 text-center text-sm text-on-dark-muted">
        <Container>{bottom}</Container>
      </div>
    </footer>
  );
}
