import { Container } from "@/core/components/Container";
import { Button } from "@/sites/tailleur-luxembourg/components/ui/Button";
import { Photo } from "@/sites/tailleur-luxembourg/components/ui/Photo";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";

type Props = { id: string; kicker: string; title: string; highlight: string; text: string; link: { label: string; href: string }; image: { src: string; alt: string } };

/** Bande photo « Mariage et cérémonie » : photo en parallaxe (CSS natif) sous un voile nuit, texte à gauche. */
export function WeddingBand({ id, kicker, title, highlight, text, link, image }: Props) {
  return (
    <section aria-labelledby={id} className="relative grid min-h-[80vh] items-end overflow-hidden">
      <div className="parallax-bg absolute -inset-y-[10%] inset-x-0">
        <Photo src={image.src} alt={image.alt} sizes="100vw" />
      </div>
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-night/95 via-night/75 to-night/20" />
      <Container className="relative py-28">
        <Reveal className="max-w-2xl">
          <p className="kicker">{kicker}</p>
          <h2 id={id} className="mt-6 text-h2">
            {title} <em>{highlight}</em>
          </h2>
          <p className="mt-5 max-w-md text-lead text-muted">{text}</p>
          <div className="mt-8">
            <Button href={link.href}>{link.label}</Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
