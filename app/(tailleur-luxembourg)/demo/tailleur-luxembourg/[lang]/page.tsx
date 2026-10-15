import type { Metadata } from "next";
import { JsonLd } from "@/core/components/JsonLd";
import { Container } from "@/core/components/Container";
import { Button } from "@/sites/tailleur-luxembourg/components/ui/Button";
import { Reveal } from "@/sites/tailleur-luxembourg/components/ui/Reveal";
import { Section, SectionHead } from "@/sites/tailleur-luxembourg/components/ui/Section";
import { Collection } from "@/sites/tailleur-luxembourg/components/sections/Collection";
import { DetailCard } from "@/sites/tailleur-luxembourg/components/sections/DetailCard";
import { DetailsStrip } from "@/sites/tailleur-luxembourg/components/sections/DetailsStrip";
import { Faq } from "@/sites/tailleur-luxembourg/components/sections/Faq";
import { FinalCta } from "@/sites/tailleur-luxembourg/components/sections/FinalCta";
import { HeroVitrine } from "@/sites/tailleur-luxembourg/components/sections/HeroVitrine";
import { Lookbook } from "@/sites/tailleur-luxembourg/components/sections/Lookbook";
import { Marquee } from "@/sites/tailleur-luxembourg/components/sections/Marquee";
import { Nuancier } from "@/sites/tailleur-luxembourg/components/sections/Nuancier";
import { Steps } from "@/sites/tailleur-luxembourg/components/sections/Steps";
import { WeddingBand } from "@/sites/tailleur-luxembourg/components/sections/WeddingBand";
import { defaultCloth, detailImages, images, lookbookColumns, lookbookFocus } from "@/sites/tailleur-luxembourg/site.config";
import { getContent, getLocale } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import { buildMetadata, faqJsonLd, localBusinessJsonLd } from "@/sites/tailleur-luxembourg/lib/seo";
import { clothCards, collectionItems } from "@/sites/tailleur-luxembourg/lib/catalog";
import { fillTemplate } from "@/core/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).home.seo, lang, paths: pathsInAllLocales("home") });
}

export default async function HomePage() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const h = c.home;
  const appointmentHref = routePath(lang, "appointment");
  const bespokeHref = routePath(lang, "bespoke");
  const pieces = collectionItems(lang, c);

  return (
    <>
      <JsonLd data={[localBusinessJsonLd(lang, c), faqJsonLd(c.faq)]} />
      <HeroVitrine
        kicker={h.hero.kicker}
        lines={h.hero.lines}
        lead={h.hero.lead}
        image={{ src: images.hero, alt: h.hero.imageAlt }}
        hotspots={h.hero.hotspots.map((s) => ({ label: fillTemplate(c.ui.hotspot, { name: s.name }), title: s.title, text: s.text }))}
        primary={{ label: c.ctas.collection, href: "#collection" }}
        secondary={{ label: c.ctas.appointment, href: appointmentHref }}
        chips={{ label: h.hero.chipsLabel, items: [...pieces.map((p) => ({ label: p.name, href: p.href })), { label: c.nav.wedding, href: routePath(lang, "wedding") }] }}
        seal={c.ui.sealText}
      />
      <Marquee items={h.marquee} />

      <Section id="etoffes" labelledBy="home-cloths" tone="alt">
        <SectionHead id="home-cloths" kicker={h.cloths.kicker} title={h.cloths.title} highlight={h.cloths.highlight} text={h.cloths.text} />
        <Nuancier items={clothCards(c)} defaultId={defaultCloth} groupLabel={h.cloths.groupLabel} labels={c.cloths.labels} link={{ label: h.cloths.link, href: routePath(lang, "cloths") }} jacket={{ src: images.swatchJacket, mask: images.swatchJacketMask }} />
      </Section>

      <Section id="collection" labelledBy="home-collection">
        <SectionHead
          id="home-collection"
          kicker={h.collection.kicker}
          title={h.collection.title}
          highlight={h.collection.highlight}
          aside={
            <Button href={bespokeHref} variant="ghost">
              {h.collection.link}
            </Button>
          }
        />
        <Collection items={pieces} />
        <p className="mt-6 text-sm text-muted">{c.ui.priceNote}</p>
      </Section>

      <section aria-labelledby="home-details" className="pb-24 md:pb-32">
        <Container>
          <DetailsStrip
            label={h.details.label}
            prev={c.ui.prev}
            next={c.ui.next}
            head={
              <Reveal className="max-w-3xl">
                <p className="kicker">{h.details.kicker}</p>
                <h2 id="home-details" className="mt-5 text-h2">
                  {h.details.title} <em>{h.details.highlight}</em>
                </h2>
              </Reveal>
            }
          >
            {h.details.items.map((d, i) => (
              <DetailCard key={d.title} index={i} title={d.title} text={d.text} image={{ src: images[detailImages[i]], alt: d.alt }} />
            ))}
          </DetailsStrip>
        </Container>
      </section>

      <Section labelledBy="home-lookbook" className="overflow-hidden pt-8 md:pt-10">
        <Lookbook
          columns={[
            lookbookColumns[0].map((k) => ({ src: images[k], alt: h.lookbook.alts[k], position: lookbookFocus[k] })),
            lookbookColumns[1].map((k) => ({ src: images[k], alt: h.lookbook.alts[k], position: lookbookFocus[k] })),
          ]}
        >
          <Reveal>
            <p className="kicker">{h.lookbook.kicker}</p>
            <h2 id="home-lookbook" className="mt-5 text-h2">
              {h.lookbook.title} <em>{h.lookbook.highlight}</em>
            </h2>
            <p className="mx-auto mt-5 max-w-sm text-muted">{h.lookbook.text}</p>
            <div className="mt-8">
              <Button href={appointmentHref} variant="ghost">
                {h.lookbook.link}
              </Button>
            </div>
          </Reveal>
        </Lookbook>
      </Section>

      <Section labelledBy="home-steps">
        <SectionHead
          id="home-steps"
          kicker={h.steps.kicker}
          title={h.steps.title}
          highlight={h.steps.highlight}
          aside={
            <Button href={routePath(lang, "craft")} variant="ghost">
              {h.steps.link}
            </Button>
          }
        />
        <Steps items={c.steps} />
      </Section>

      <WeddingBand
        id="home-wedding"
        kicker={h.wedding.kicker}
        title={h.wedding.title}
        highlight={h.wedding.highlight}
        text={h.wedding.text}
        link={{ label: h.wedding.link, href: routePath(lang, "wedding") }}
        image={{ src: images.wedding, alt: c.wedding.imageAlt }}
      />

      <Section labelledBy="home-faq">
        <SectionHead id="home-faq" kicker={h.faq.kicker} title={h.faq.title} highlight={h.faq.highlight} />
        <Faq items={c.faq} />
      </Section>

      <FinalCta
        id="home-cta"
        kicker={h.final.kicker}
        title={h.final.title}
        highlight={h.final.highlight}
        text={h.final.text}
        primary={{ label: c.ctas.appointment, href: appointmentHref }}
        secondary={{ label: c.ctas.write, href: routePath(lang, "contact") }}
      />
    </>
  );
}
