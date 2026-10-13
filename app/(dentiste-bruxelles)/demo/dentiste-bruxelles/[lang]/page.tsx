import type { Metadata } from "next";
import { JsonLd } from "@/core/components/JsonLd";
import { Button } from "@/sites/dentiste-bruxelles/components/ui/Button";
import { Photo } from "@/sites/dentiste-bruxelles/components/ui/Photo";
import { Section, SectionHead } from "@/sites/dentiste-bruxelles/components/ui/Section";
import { BreathingExercise } from "@/sites/dentiste-bruxelles/components/sections/BreathingExercise";
import { Commitments } from "@/sites/dentiste-bruxelles/components/sections/Commitments";
import { Faq } from "@/sites/dentiste-bruxelles/components/sections/Faq";
import { FinalCta } from "@/sites/dentiste-bruxelles/components/sections/FinalCta";
import { Gallery } from "@/sites/dentiste-bruxelles/components/sections/Gallery";
import { HeroBreath } from "@/sites/dentiste-bruxelles/components/sections/HeroBreath";
import { Marquee } from "@/sites/dentiste-bruxelles/components/sections/Marquee";
import { PhotoPanel } from "@/sites/dentiste-bruxelles/components/sections/PhotoPanel";
import { TreatmentGrid } from "@/sites/dentiste-bruxelles/components/sections/TreatmentGrid";
import { VisitStory } from "@/sites/dentiste-bruxelles/components/sections/VisitStory";
import { business, emergencyHref, galleryKeys, images, settings, visitImages } from "@/sites/dentiste-bruxelles/site.config";
import { localeMeta } from "@/sites/dentiste-bruxelles/i18n/config";
import { getContent, getLocale } from "@/sites/dentiste-bruxelles/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/dentiste-bruxelles/i18n/routes";
import { formatAddressLines, formatPhone } from "@/sites/dentiste-bruxelles/lib/format";
import { buildMetadata, faqJsonLd, localBusinessJsonLd } from "@/sites/dentiste-bruxelles/lib/seo";
import { treatmentItems } from "@/sites/dentiste-bruxelles/lib/treatments";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).home.seo, lang, paths: pathsInAllLocales("home") });
}

export default async function HomePage() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const h = c.home;
  const appointmentHref = routePath(lang, "appointment");
  const emergencyPath = routePath(lang, "emergency");
  const [g0, g1, g2, g3] = galleryKeys.map((k) => ({ src: images[k], ...h.gallery.items[k] }));

  return (
    <>
      <JsonLd data={[localBusinessJsonLd(lang, c), faqJsonLd(c.faq)]} />
      <HeroBreath
        pill={{ place: h.hero.place, text: h.hero.pill }}
        lines={h.hero.lines}
        lead={h.hero.lead}
        primary={{ label: c.ctas.appointment, href: appointmentHref }}
        secondary={{ label: c.ctas.emergency, href: emergencyPath }}
        trust={h.hero.trust}
        slot={{ ...h.hero.slot, tag: c.ui.example, intl: localeMeta[lang].intl }}
        hand={h.hero.hand}
        motion={c.ui.motion}
      />
      <Marquee items={h.marquee} />

      <Section labelledBy="home-commitments">
        <SectionHead id="home-commitments" kicker={h.commitments.kicker} title={h.commitments.title} highlight={h.commitments.highlight} text={h.commitments.text} />
        <Commitments items={c.commitments} />
      </Section>

      <Section labelledBy="home-gallery" className="pt-0 md:pt-0">
        <SectionHead id="home-gallery" kicker={h.gallery.kicker} title={h.gallery.title} highlight={h.gallery.highlight} text={h.gallery.text} />
        <Gallery items={[g0, g1, g2, g3]} />
      </Section>

      <Section labelledBy="home-visit" tone="white" className="rounded-t-(--radius-xl)">
        <SectionHead id="home-visit" kicker={h.visit.kicker} title={h.visit.title} highlight={h.visit.highlight} text={h.visit.text} />
        <VisitStory
          steps={c.visitSteps}
          stageImages={visitImages.map((k) => <Photo key={k} src={images[k]} alt="" sizes="(min-width: 1024px) 560px, 100vw" />)}
          stepImages={visitImages.map((k, i) => <Photo key={k} src={images[k]} alt={c.visitSteps[i].imageAlt} sizes="100vw" />)}
        />
        <div className="mt-10">
          <Button href={routePath(lang, "visit")} variant="outline">
            {h.visit.link}
          </Button>
        </div>
      </Section>

      <Section id="soins" labelledBy="home-treatments" tone="white" className="pt-8 md:pt-10">
        <SectionHead id="home-treatments" kicker={h.treatments.kicker} title={h.treatments.title} highlight={h.treatments.highlight} text={h.treatments.text} />
        <TreatmentGrid
          items={treatmentItems(lang, c)}
          readMore={c.ui.readMore}
          emergency={{
            title: c.emergencyCard.title,
            text: c.emergencyCard.text,
            phone: formatPhone(business.emergencyPhone, settings.country),
            phoneHref: emergencyHref,
            source: c.ui.garde.source,
            link: { label: c.emergencyCard.link, href: emergencyPath },
          }}
        />
        <div className="mt-10">
          <Button href={routePath(lang, "treatments")} variant="outline">
            {h.treatments.link}
          </Button>
        </div>
      </Section>

      <Section id="respirer" labelledBy="home-breathe">
        <PhotoPanel image={{ src: images.lavender, alt: "" }}>
          <p className="kicker">{h.breathe.kicker}</p>
          <h2 id="home-breathe" className="mt-3 text-[clamp(2rem,1.5rem+2vw,3rem)] leading-tight">
            {h.breathe.title}
          </h2>
          <p className="mt-3 text-muted">{h.breathe.text}</p>
          <BreathingExercise labels={h.breathe} />
        </PhotoPanel>
      </Section>

      <Section labelledBy="home-access" className="pt-0 md:pt-0">
        <SectionHead id="home-access" kicker={h.access.kicker} title={h.access.title} highlight={h.access.highlight} />
        <PhotoPanel image={{ src: images.park, alt: h.access.imageAlt }} align="end">
          <h3 className="text-h3">{business.name}</h3>
          <address className="mt-3 not-italic text-muted">
            {formatAddressLines(business.address, settings.country).map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <p className="mt-2 text-sm text-muted">{c.contact.access[0].text}</p>
          <div className="mt-5">
            <Button href={routePath(lang, "contact")} variant="outline">
              {h.access.link}
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted">{h.access.credit}</p>
        </PhotoPanel>
      </Section>

      <Section labelledBy="home-faq" className="pt-0 md:pt-0">
        <SectionHead id="home-faq" kicker={h.faq.kicker} title={h.faq.title} highlight={h.faq.highlight} />
        <Faq items={c.faq} />
      </Section>

      <FinalCta id="home-cta" title={h.final.title} highlight={h.final.highlight} text={h.final.text} primary={{ label: c.ctas.appointment, href: appointmentHref }} secondary={{ label: c.ctas.emergency, href: emergencyPath }} />
    </>
  );
}
