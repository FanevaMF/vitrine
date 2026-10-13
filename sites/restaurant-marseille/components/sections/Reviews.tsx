import { Star } from "lucide-react";
import { Card } from "@/sites/restaurant-marseille/components/ui/Card";
import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import { SectionTitle } from "@/sites/restaurant-marseille/components/ui/SectionTitle";
import { fillTemplate } from "@/core/lib/utils";
import type { Review } from "@/sites/restaurant-marseille/site.config";

type Props = {
  id: string;
  title: string;
  kicker?: string;
  badge: string;
  disclaimer: string;
  /** Note moyenne affichée à côté du titre (facultative : jamais inventée pour une démo). */
  average?: string;
  ratingLabel: string;
  exampleTag: string;
  reviews: ReadonlyArray<Review>;
};

export function Reviews({ id, title, kicker, badge, disclaimer, average, ratingLabel, exampleTag, reviews }: Props) {
  return (
    <Section tone="light" labelledBy={id}>
      <SectionTitle id={id} title={title} kicker={kicker} subtitle={average ? `${average} · ${badge}` : badge} />
      <ul className="grid gap-5 md:grid-cols-3 md:gap-6">
        {reviews.map((r, i) => (
          <Reveal as="li" key={`${r.author}-${r.date}`} index={i}>
            <Card as="figure" interactive className="flex h-full flex-col">
              <p role="img" aria-label={fillTemplate(ratingLabel, { rating: r.rating })} className="flex gap-1 text-brand-600">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} aria-hidden="true" className="size-5" strokeWidth={1.75} fill={n <= r.rating ? "currentColor" : "none"} />
                ))}
              </p>
              <blockquote className="review-quote mt-4 flex-1">
                <p>{r.text}</p>
              </blockquote>
              <figcaption className="mt-5 border-t border-line pt-4 text-sm">
                <strong className="text-brand">{r.author}</strong>
                <span className="block text-muted">
                  {r.context} · {r.date}
                </span>
                {r.isExample ? (
                  <span className="mt-2 inline-block rounded-(--radius-pill) bg-accent-soft px-3 py-0.5 text-xs font-semibold text-brand">{exampleTag}</span>
                ) : null}
              </figcaption>
            </Card>
          </Reveal>
        ))}
      </ul>
      <p className="mt-8 max-w-3xl text-sm text-muted">{disclaimer}</p>
    </Section>
  );
}
