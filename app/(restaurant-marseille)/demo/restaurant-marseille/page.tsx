import { SITE_BASE } from "@/sites/restaurant-marseille/base";
import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import { UtensilsCrossed } from "lucide-react";
import { MenuCards } from "@/sites/restaurant-marseille/components/menu/MenuCards";
import { RotatingTable } from "@/sites/restaurant-marseille/components/menu/RotatingTable";
import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";
import { JsonLd } from "@/core/components/JsonLd";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import { ChefTeaser } from "@/sites/restaurant-marseille/components/sections/ChefTeaser";
import { Faq } from "@/sites/restaurant-marseille/components/sections/Faq";
import { FinalCta } from "@/sites/restaurant-marseille/components/sections/FinalCta";
import { Gallery } from "@/sites/restaurant-marseille/components/sections/Gallery";
import { Hero } from "@/sites/restaurant-marseille/components/sections/Hero";
import { Marquee } from "@/sites/restaurant-marseille/components/sections/Marquee";
import { PracticalInfo } from "@/sites/restaurant-marseille/components/sections/PracticalInfo";
import { Reviews } from "@/sites/restaurant-marseille/components/sections/Reviews";
import { TrustBadges } from "@/sites/restaurant-marseille/components/sections/TrustBadges";
import { formatAddressLines, formatPhone, formatPrice } from "@/sites/restaurant-marseille/lib/format";
import { openingHours } from "@/sites/restaurant-marseille/lib/hours";
import { buildMetadata, faqJsonLd, localBusinessJsonLd } from "@/sites/restaurant-marseille/lib/seo";
import { business, ctas, faq, gallery, menus, pages, reviews, reviewsMeta, settings, uiLabels, type HomeSection } from "@/sites/restaurant-marseille/site.config";

export const metadata: Metadata = buildMetadata({ seo: pages.home.seo, path: SITE_BASE });

const h = pages.home;

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
/** Sur-titre numéroté selon l'ordre d'affichage : « II — La carte ». */
const kicker = (key: HomeSection) => {
  const label = h.kickers[key];
  if (!label) return undefined;
  const rank = h.sections.filter((k) => h.kickers[k]).indexOf(key);
  return `${ROMAN[rank] ?? rank + 1} — ${label}`;
};
const price = (amount: number) => formatPrice(amount, settings);

/** Chaque section de l'accueil, rendue seulement si elle figure dans `pages.home.sections` (et dans cet ordre). */
const sections: Record<HomeSection, () => ReactNode> = {
  hero: () => (
    <Hero
      variant={h.hero.variant}
      wordmark={business.name}
      scrollCue={h.hero.scrollCue}
      eyebrow={h.hero.eyebrow}
      title={h.hero.title}
      highlight={h.hero.highlight}
      subtitle={h.hero.subtitle}
      primaryCta={{ label: h.hero.primaryCta, href: ctas.primaryHref }}
      secondaryCta={{ label: h.hero.secondaryCta, href: ctas.menuHref }}
      reassurance={h.hero.reassurance}
      image={h.hero.image}
      fallbackIcon={<UtensilsCrossed strokeWidth={1.25} />}
    />
  ),
  marquee: () => <Marquee items={h.marquee.items} label={h.marquee.label} motionLabels={uiLabels.motion} />,
  highlights: () => <TrustBadges items={h.highlights} />,
  chef: () => (
    <ChefTeaser id="home-chef" kicker={kicker("chef")} title={h.chef.title} text={h.chef.text} photo={pages.chef.photo} link={{ label: h.chef.linkLabel, href: `${SITE_BASE}/le-chef` }} />
  ),
  menus: () => (
    <Section labelledBy="home-menus" className="overflow-x-clip">
      <Reveal className="mb-12 md:mb-16">
        <RotatingTable plates={h.menusSection.plates} ringText={h.menusSection.ringText} motionLabels={uiLabels.motion}>
          <p className="eyebrow whitespace-nowrap text-muted max-sm:tracking-[0.1em]">{kicker("menus")}</p>
          <h2 id="home-menus" className="mt-2 text-lg leading-tight font-display sm:text-h3 md:mt-3 md:text-h2">
            {h.menusSection.title}
          </h2>
        </RotatingTable>
        <p className="mx-auto mt-8 max-w-2xl text-center text-lead text-muted">{h.menusSection.subtitle}</p>
      </Reveal>
      <MenuCards
        menus={menus}
        prices={Object.fromEntries(menus.map((m) => [m.slug, price(m.price)]))}
        perPerson={pages.menu.perPerson}
        href={ctas.menuHref}
        linkLabel={h.menusSection.linkLabel}
      />
    </Section>
  ),
  gallery: () => <Gallery id="home-gallery" kicker={kicker("gallery")} title={h.gallerySection.title} subtitle={h.gallerySection.subtitle} items={gallery} />,
  reviews: () => (
    <Reviews
      id="home-reviews"
      kicker={kicker("reviews")}
      title={reviewsMeta.title}
      badge={reviewsMeta.badge}
      disclaimer={reviewsMeta.disclaimer}
      ratingLabel={uiLabels.ratingLabel}
      exampleTag={uiLabels.exampleTag}
      reviews={reviews.slice(0, h.reviewsSection.count)}
    />
  ),
  practical: () => (
    <PracticalInfo
      id="home-practical"
      kicker={kicker("practical")}
      title={h.practicalSection.title}
      hoursTitle={pages.practical.hoursTitle}
      hours={openingHours()}
      addressTitle={pages.practical.addressTitle}
      addressLines={formatAddressLines(business.address, settings.country)}
      phone={{ text: formatPhone(business.phone, settings.country), href: business.phoneHref, label: uiLabels.contact.phone }}
      link={{ label: h.practicalSection.linkLabel, href: `${SITE_BASE}/infos-pratiques` }}
    />
  ),
  faq: () => <Faq id="home-faq" kicker={kicker("faq")} title={h.faqSection.title} subtitle={h.faqSection.subtitle} items={faq} />,
  finalCta: () => (
    <FinalCta
      id="home-cta"
      title={h.finalCta.title}
      text={h.finalCta.text}
      primaryCta={{ label: h.finalCta.primaryCta, href: ctas.primaryHref }}
      secondaryCta={{ label: h.finalCta.secondaryCta, href: business.phoneHref }}
    />
  ),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={h.sections.includes("faq") ? [localBusinessJsonLd(), faqJsonLd(faq)] : localBusinessJsonLd()} />
      {h.sections.map((key) => (
        <Fragment key={key}>{sections[key]()}</Fragment>
      ))}
    </>
  );
}
