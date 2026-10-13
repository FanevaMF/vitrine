import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/dentiste-bruxelles/components/ui/Breadcrumb";
import { Section } from "@/sites/dentiste-bruxelles/components/ui/Section";
import { FinalCta } from "@/sites/dentiste-bruxelles/components/sections/FinalCta";
import { PageIntro } from "@/sites/dentiste-bruxelles/components/sections/PageIntro";
import { TreatmentGrid } from "@/sites/dentiste-bruxelles/components/sections/TreatmentGrid";
import { business, emergencyHref, settings } from "@/sites/dentiste-bruxelles/site.config";
import { getContent, getLocale } from "@/sites/dentiste-bruxelles/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/dentiste-bruxelles/i18n/routes";
import { formatPhone } from "@/sites/dentiste-bruxelles/lib/format";
import { buildMetadata } from "@/sites/dentiste-bruxelles/lib/seo";
import { treatmentItems } from "@/sites/dentiste-bruxelles/lib/treatments";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).treatments.seo, lang, paths: pathsInAllLocales("treatments") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.treatments;
  const emergencyPath = routePath(lang, "emergency");
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.treatments, href: routePath(lang, "treatments") }]} />
      <PageIntro title={p.h1} intro={p.intro} />
      <Section className="pt-0 md:pt-0" labelledBy="treatments-list">
        <h2 id="treatments-list" className="sr-only">
          {c.nav.treatments}
        </h2>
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
      </Section>
      <FinalCta id="treatments-cta" title={c.home.final.title} highlight={c.home.final.highlight} text={c.home.final.text} primary={{ label: c.ctas.appointment, href: routePath(lang, "appointment") }} secondary={{ label: c.ctas.emergency, href: emergencyPath }} />
    </>
  );
}
