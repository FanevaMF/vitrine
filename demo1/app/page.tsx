import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { Commitments } from "@/components/sections/Commitments";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { ProjectsList } from "@/components/sections/ProjectsList";
import { Reviews } from "@/components/sections/Reviews";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Steps } from "@/components/sections/Steps";
import { TrustBadges } from "@/components/sections/TrustBadges";
import { withMediaAvailability } from "@/lib/images";
import { buildMetadata, faqJsonLd, localBusinessJsonLd } from "@/lib/seo";
import { business, ctas, faq, pages, projects, reviews, reviewsMeta, serviceArea, services, settings, uiLabels } from "@/site.config";

export const metadata: Metadata = buildMetadata({ seo: pages.home.seo, path: "/" });

export default function HomePage() {
  const h = pages.home;
  const featured = h.beforeAfter.projectSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  return (
    <>
      <JsonLd data={[localBusinessJsonLd(), faqJsonLd(faq)]} />
      <Hero
        eyebrow={h.hero.eyebrow}
        title={h.hero.title}
        highlight={h.hero.highlight}
        subtitle={h.hero.subtitle}
        primaryCta={{ label: h.hero.primaryCta, href: business.phoneHref }}
        secondaryCta={{ label: h.hero.secondaryCta, href: ctas.quoteHref }}
        reassurance={h.hero.reassurance}
        image={h.hero.image}
      />
      <TrustBadges items={h.trustBadges} />
      <ServicesGrid
        id="home-services"
        title={h.servicesSection.title}
        subtitle={h.servicesSection.subtitle}
        services={services}
        priceLabel={pages.services.priceLabel}
        linkLabel={h.servicesSection.linkLabel}
      />
      <Commitments id="home-commitments" title={h.commitments.title} items={h.commitments.items} />
      <Steps id="home-steps" title={h.steps.title} items={h.steps.items} />
      <ProjectsList
        id="home-projects"
        title={h.beforeAfter.title}
        subtitle={h.beforeAfter.subtitle}
        projects={withMediaAvailability(featured)}
        durationLabel={pages.projects.durationLabel}
        sliderLabels={uiLabels.projects}
        exampleBadge={settings.isDemo ? uiLabels.projects.exampleBadge : undefined}
        footer={<Button href="/realisations" variant="secondary">{h.beforeAfter.linkLabel}</Button>}
      />
      <Reviews
        id="home-reviews"
        title={h.reviewsSection.title}
        badge={reviewsMeta.badge}
        disclaimer={reviewsMeta.disclaimer}
        average={reviewsMeta.average}
        ratingLabel={uiLabels.ratingLabel}
        exampleTag={uiLabels.exampleTag}
        reviews={reviews.slice(0, h.reviewsSection.count)}
      />
      <ServiceArea
        id="home-area"
        title={serviceArea.title}
        intro={serviceArea.intro}
        note={serviceArea.note}
        map={serviceArea.map}
        communes={serviceArea.communes}
      />
      <Faq id="home-faq" title={h.faqSection.title} subtitle={h.faqSection.subtitle} items={faq} />
      <FinalCta
        id="home-cta"
        title={h.finalCta.title}
        text={h.finalCta.text}
        primaryCta={{ label: h.finalCta.primaryCta, href: business.phoneHref }}
        secondaryCta={{ label: h.finalCta.secondaryCta, href: ctas.quoteHref }}
      />
    </>
  );
}
