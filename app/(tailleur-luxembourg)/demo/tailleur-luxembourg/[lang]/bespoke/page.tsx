import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/tailleur-luxembourg/components/ui/Breadcrumb";
import { Section } from "@/sites/tailleur-luxembourg/components/ui/Section";
import { Collection } from "@/sites/tailleur-luxembourg/components/sections/Collection";
import { FinalCta } from "@/sites/tailleur-luxembourg/components/sections/FinalCta";
import { PageIntro } from "@/sites/tailleur-luxembourg/components/sections/PageIntro";
import { getContent, getLocale } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import { buildMetadata } from "@/sites/tailleur-luxembourg/lib/seo";
import { collectionItems } from "@/sites/tailleur-luxembourg/lib/catalog";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).pieces.seo, lang, paths: pathsInAllLocales("bespoke") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.pieces;
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.bespoke, href: routePath(lang, "bespoke") }]} />
      <PageIntro kicker={c.tagline} title={p.h1} intro={p.intro} />
      <Section className="pt-0 md:pt-0">
        <Collection items={collectionItems(lang, c)} />
        <p className="mt-6 text-sm text-muted">{c.ui.priceNote}</p>
      </Section>
      <FinalCta
        id="bespoke-cta"
        kicker={c.home.final.kicker}
        title={c.home.final.title}
        highlight={c.home.final.highlight}
        text={c.home.final.text}
        primary={{ label: c.ctas.appointment, href: routePath(lang, "appointment") }}
        secondary={{ label: c.nav.alterations, href: routePath(lang, "alterations") }}
      />
    </>
  );
}
