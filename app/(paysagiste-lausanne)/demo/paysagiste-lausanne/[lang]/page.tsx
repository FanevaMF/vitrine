import type { Metadata } from "next";
import { JsonLd } from "@/core/components/JsonLd";
import { Section } from "@/sites/paysagiste-lausanne/components/ui/Section";
import { SectionTitle } from "@/sites/paysagiste-lausanne/components/ui/SectionTitle";
import { Button } from "@/sites/paysagiste-lausanne/components/ui/Button";
import { Faq } from "@/sites/paysagiste-lausanne/components/sections/Faq";
import { FinalCta } from "@/sites/paysagiste-lausanne/components/sections/FinalCta";
import { HeroHerbier } from "@/sites/paysagiste-lausanne/components/sections/HeroHerbier";
import { ProofBand } from "@/sites/paysagiste-lausanne/components/sections/ProofBand";
import { ProjectsRail } from "@/sites/paysagiste-lausanne/components/sections/ProjectsRail";
import { SeasonSelector } from "@/sites/paysagiste-lausanne/components/sections/SeasonSelector";
import { ServiceCards } from "@/sites/paysagiste-lausanne/components/sections/ServiceCards";
import { seasonImages } from "@/sites/paysagiste-lausanne/site.config";
import { imageAvailable } from "@/sites/paysagiste-lausanne/lib/images";
import { getContent, getLocale } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import { images, phoneHref } from "@/sites/paysagiste-lausanne/site.config";
import { projectItems } from "@/sites/paysagiste-lausanne/lib/projects";
import { buildMetadata, faqJsonLd, localBusinessJsonLd } from "@/sites/paysagiste-lausanne/lib/seo";
import { serviceItems } from "@/sites/paysagiste-lausanne/lib/services";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).home.seo, lang, paths: pathsInAllLocales("home") });
}

export default async function HomePage() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const h = c.home;
  const quoteHref = routePath(lang, "quote");
  const contactHref = routePath(lang, "contact");

  return (
    <>
      <JsonLd data={[localBusinessJsonLd(lang, c), faqJsonLd(c.faq)]} />
      <HeroHerbier
        eyebrow={h.hero.eyebrow}
        title={h.hero.title}
        highlight={h.hero.highlight}
        subtitle={h.hero.subtitle}
        primaryCta={{ label: h.hero.primaryCta, href: quoteHref }}
        secondaryCta={{ label: h.hero.secondaryCta, href: routePath(lang, "services") }}
        reassurance={h.hero.reassurance}
        image={{ src: images.hero, alt: h.hero.imageAlt }}
        specimen={h.hero.specimen}
        badge={{ text: h.hero.badge, pause: c.ui.motion.pause, play: c.ui.motion.play }}
      />
      <ProofBand items={h.proof} />
      <Section labelledBy="home-services">
        <SectionTitle id="home-services" kicker={h.kickers.services} title={h.servicesSection.title} subtitle={h.servicesSection.subtitle} />
        <ServiceCards items={serviceItems(lang, c)} plateLabel={c.ui.plate} />
        <div className="mt-12">
          <Button href={routePath(lang, "services")} variant="secondary">
            {h.servicesSection.linkLabel}
          </Button>
        </div>
      </Section>
      <Section tone="light" labelledBy="home-seasons" className="season-section">
        <SectionTitle id="home-seasons" kicker={h.kickers.seasons} title={h.seasons.title} subtitle={h.seasons.subtitle} />
        <SeasonSelector
          tablistLabel={h.seasons.tablistLabel}
          items={(["spring", "summer", "autumn", "winter"] as const).map((key) => ({ key, ...h.seasons.items[key], image: imageAvailable(seasonImages[key]) ? seasonImages[key] : undefined }))}
          cta={{ label: h.seasons.cta, href: quoteHref }}
        />
      </Section>
      <Section labelledBy="home-projects">
        <SectionTitle id="home-projects" kicker={h.kickers.projects} title={h.projects.title} subtitle={h.projects.subtitle} />
        <ProjectsRail items={projectItems(lang, c)} exampleTag={c.ui.exampleTag} label={h.projects.title} />
        <div className="mt-4">
          <Button href={routePath(lang, "projects")} variant="secondary">
            {h.projects.linkLabel}
          </Button>
        </div>
      </Section>
      <Faq id="home-faq" kicker={h.kickers.faq} title={h.faqSection.title} subtitle={h.faqSection.subtitle} items={c.faq} />
      <FinalCta
        id="home-cta"
        title={h.finalCta.title}
        text={h.finalCta.text}
        primaryCta={{ label: h.finalCta.primaryCta, href: quoteHref }}
        secondaryCta={{ label: h.finalCta.secondaryCta, href: phoneHref(contactHref) }}
      />
    </>
  );
}
