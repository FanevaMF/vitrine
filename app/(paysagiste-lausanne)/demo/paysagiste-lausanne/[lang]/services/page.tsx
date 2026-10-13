import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/paysagiste-lausanne/components/ui/Breadcrumb";
import { Section } from "@/sites/paysagiste-lausanne/components/ui/Section";
import { PageIntro } from "@/sites/paysagiste-lausanne/components/sections/PageIntro";
import { ServiceCards } from "@/sites/paysagiste-lausanne/components/sections/ServiceCards";
import { getContent, getLocale } from "@/sites/paysagiste-lausanne/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/paysagiste-lausanne/i18n/routes";
import { buildMetadata } from "@/sites/paysagiste-lausanne/lib/seo";
import { serviceItems } from "@/sites/paysagiste-lausanne/lib/services";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).services.seo, lang, paths: pathsInAllLocales("services") });
}

export default async function ServicesPage() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const crumbs = [
    { label: c.nav.home, href: routePath(lang, "home") },
    { label: c.services.h1, href: routePath(lang, "services") },
  ];
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={crumbs} />
      <PageIntro title={c.services.h1} intro={c.services.intro} />
      <Section>
        <ServiceCards items={serviceItems(lang, c)} plateLabel={c.ui.plate} />
      </Section>
    </>
  );
}
