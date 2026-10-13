import { SITE_BASE } from "@/sites/restaurant-marseille/base";
import type { Metadata } from "next";
import { Info, Leaf, Wine } from "lucide-react";
import { MenuDetail } from "@/sites/restaurant-marseille/components/menu/MenuDetail";
import { RotatingTable } from "@/sites/restaurant-marseille/components/menu/RotatingTable";
import { Container } from "@/core/components/Container";
import { Breadcrumb } from "@/sites/restaurant-marseille/components/ui/Breadcrumb";
import { Card } from "@/sites/restaurant-marseille/components/ui/Card";
import { JsonLd } from "@/core/components/JsonLd";
import { Section } from "@/sites/restaurant-marseille/components/ui/Section";
import { FinalCta } from "@/sites/restaurant-marseille/components/sections/FinalCta";
import { formatPrice } from "@/sites/restaurant-marseille/lib/format";
import { buildMetadata, menuJsonLd } from "@/sites/restaurant-marseille/lib/seo";
import { allergenLabels, business, ctas, menuNotes, menus, pages, settings, uiLabels } from "@/sites/restaurant-marseille/site.config";

const page = pages.menu;

export const metadata: Metadata = buildMetadata({ seo: page.seo, path: `${SITE_BASE}/la-carte` });

const price = (amount: number) => formatPrice(amount, settings);

export default function MenuPage() {
  const hasPairing = menus.some((m) => m.pairing);
  return (
    <>
      <JsonLd data={menuJsonLd(menus)} />
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: page.h1, href: `${SITE_BASE}/la-carte` },
        ]}
      />
      {/* Hero : la table tournante de l'accueil, le titre de la page (unique h1) au centre */}
      <header className="overflow-x-clip border-b border-line pb-12 pt-4 md:pb-16 md:pt-8">
        <Container>
          <RotatingTable plates={pages.home.menusSection.plates} ringText={pages.home.menusSection.ringText} motionLabels={uiLabels.motion} priority>
            <p className="eyebrow text-muted max-sm:tracking-[0.1em] sm:whitespace-nowrap">{page.eyebrow}</p>
            <h1 className="mt-2 text-xl leading-tight font-display sm:text-h2 md:mt-3 md:text-h1">{page.h1}</h1>
          </RotatingTable>
          <p className="mx-auto max-w-2xl text-center text-lead text-muted">{page.intro}</p>
        </Container>
      </header>

      <Section>
        <div className="space-y-8 md:space-y-10">
          {menus.map((m, i) => (
            <MenuDetail
              key={m.slug}
              menu={m}
              index={Math.min(i, 2)}
              price={price(m.price)}
              pairingPrice={m.pairing ? price(m.pairing.price) : undefined}
              labels={page}
              allergenLabels={allergenLabels}
            />
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Card className="h-full">
            <h2 className="inline-flex items-center gap-2 text-h3 font-display">
              <Info aria-hidden="true" className="size-6 text-brand-600" strokeWidth={1.75} />
              {menuNotes.allergensTitle}
            </h2>
            <p className="mt-3 text-muted">{menuNotes.allergensIntro}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {Object.values(allergenLabels).map((label) => (
                <li key={label} className="rounded-(--radius-pill) border border-line px-3 py-1 text-sm text-brand">
                  {label}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="h-full">
            <ul className="space-y-4">
              <li className="flex gap-3">
                <Leaf aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-600" strokeWidth={1.75} />
                <span>{menuNotes.vegetarianNote}</span>
              </li>
              <li className="flex gap-3">
                <Info aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-600" strokeWidth={1.75} />
                <span>
                  {menuNotes.seasonNote} {menuNotes.priceNote}
                </span>
              </li>
              {hasPairing ? (
                <li className="flex gap-3">
                  <Wine aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-600" strokeWidth={1.75} />
                  <span className="font-semibold text-brand">{menuNotes.alcoholWarning}</span>
                </li>
              ) : null}
            </ul>
          </Card>
        </div>
      </Section>

      <FinalCta
        id="menu-cta"
        title={page.cta.title}
        text={page.cta.text}
        primaryCta={{ label: ctas.primaryLong, href: ctas.primaryHref }}
        secondaryCta={{ label: ctas.callLong, href: business.phoneHref }}
      />
    </>
  );
}
