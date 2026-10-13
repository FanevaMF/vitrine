import { Clock, MapPin, Phone } from "lucide-react";
import { Button } from "@/sites/restaurant-marseille/components/ui/Button";
import { Card } from "@/sites/restaurant-marseille/components/ui/Card";
import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import { SectionTitle } from "@/sites/restaurant-marseille/components/ui/SectionTitle";

type Props = {
  id: string;
  title: string;
  kicker?: string;
  hoursTitle: string;
  hours: ReadonlyArray<{ days: string; hours: string }>;
  addressTitle: string;
  addressLines: ReadonlyArray<string>;
  phone: { text: string; href: string; label: string };
  link?: { label: string; href: string };
};

/** Horaires, adresse et téléphone en un coup d'œil. */
export function PracticalInfo({ id, title, kicker, hoursTitle, hours, addressTitle, addressLines, phone, link }: Props) {
  return (
    <Section tone="light" labelledBy={id}>
      <SectionTitle id={id} title={title} kicker={kicker} />
      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        <Reveal>
          <Card className="h-full">
            <h3 className="inline-flex items-center gap-2 text-h3 font-display">
              <Clock aria-hidden="true" className="size-6 text-brand-600" strokeWidth={1.75} />
              {hoursTitle}
            </h3>
            <dl className="mt-4 space-y-3">
              {hours.map((h) => (
                <div key={h.days} className="flex flex-col sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="font-semibold text-brand">{h.days}</dt>
                  <dd className="text-muted">{h.hours}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
        <Reveal index={1}>
          <Card className="flex h-full flex-col">
            <h3 className="inline-flex items-center gap-2 text-h3 font-display">
              <MapPin aria-hidden="true" className="size-6 text-brand-600" strokeWidth={1.75} />
              {addressTitle}
            </h3>
            <address className="mt-4 flex-1 not-italic">
              {addressLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <a href={phone.href} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-brand underline underline-offset-2">
                <Phone aria-hidden="true" className="size-5 text-brand-600" strokeWidth={1.75} />
                <span className="sr-only">{phone.label} : </span>
                {phone.text}
              </a>
            </address>
            {link ? (
              <Button href={link.href} variant="ghost" className="mt-4 self-start px-0">
                {link.label}
              </Button>
            ) : null}
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
