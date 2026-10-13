import { SITE_BASE } from "@/sites/plombier-lyon/base";
import type { Metadata } from "next";
import { Button } from "@/sites/plombier-lyon/components/ui/Button";
import { JsonLd } from "@/core/components/JsonLd";
import { Commitments } from "@/sites/plombier-lyon/components/sections/Commitments";
import { Faq } from "@/sites/plombier-lyon/components/sections/Faq";
import { FinalCta } from "@/sites/plombier-lyon/components/sections/FinalCta";
import { Hero } from "@/sites/plombier-lyon/components/sections/Hero";
import { ProjectsList } from "@/sites/plombier-lyon/components/sections/ProjectsList";
import { Reviews } from "@/sites/plombier-lyon/components/sections/Reviews";
import { ServiceArea } from "@/sites/plombier-lyon/components/sections/ServiceArea";
import { ServicesGrid } from "@/sites/plombier-lyon/components/sections/ServicesGrid";
import { Steps } from "@/sites/plombier-lyon/components/sections/Steps";
import { TrustBadges } from "@/sites/plombier-lyon/components/sections/TrustBadges";
import { withMediaAvailability } from "@/sites/plombier-lyon/lib/images";
import { buildMetadata, faqJsonLd, localBusinessJsonLd } from "@/sites/plombier-lyon/lib/seo";
import { business, ctas, faq, pages, projects, reviews, reviewsMeta, serviceArea, services, settings, uiLabels } from "@/sites/plombier-lyon/site.config";

export const metadata: Metadata = buildMetadata({ seo: pages.home.seo, path: SITE_BASE });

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
        footer={<Button href={`${SITE_BASE}/realisations`} variant="secondary">{h.beforeAfter.linkLabel}</Button>}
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
