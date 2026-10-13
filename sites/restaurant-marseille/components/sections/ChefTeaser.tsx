import { ChefHat } from "lucide-react";
import { Button } from "@/sites/restaurant-marseille/components/ui/Button";
import { MediaFrame } from "@/sites/restaurant-marseille/components/ui/MediaFrame";
import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import type { Img } from "@/sites/restaurant-marseille/site.config";

type Props = { id: string; title: string; kicker?: string; text: string; photo: Img; link: { label: string; href: string } };

/** Présentation courte du chef (ou du gérant) : photo verticale et texte. */
export function ChefTeaser({ id, title, kicker, text, photo, link }: Props) {
  return (
    <Section tone="light" labelledBy={id}>
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,360px)_1fr] md:gap-14">
        <Reveal>
          <MediaFrame image={photo} sizes="(min-width: 768px) 360px, 100vw" className="aspect-[4/5] rounded-(--radius-card) shadow-lift" fallbackIcon={<ChefHat strokeWidth={1.25} />} />
        </Reveal>
        <Reveal index={1}>
          {kicker ? <p className="eyebrow mb-4 text-muted">{kicker}</p> : null}
          <h2 id={id} className="text-h2 font-display">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-lead text-muted">{text}</p>
          <Button href={link.href} variant="secondary" className="mt-8">
            {link.label}
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
