import type { Metadata } from "next";
import { Breadcrumb } from "@/sites/tailleur-luxembourg/components/ui/Breadcrumb";
import { PageIntro } from "@/sites/tailleur-luxembourg/components/sections/PageIntro";
import { TextSections } from "@/sites/tailleur-luxembourg/components/sections/TextSections";
import { getContent, getLocale } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import { buildMetadata } from "@/sites/tailleur-luxembourg/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).privacy.seo, lang, paths: pathsInAllLocales("privacy") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.privacy;
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: p.h1, href: routePath(lang, "privacy") }]} />
      <PageIntro title={p.h1} intro={p.intro} />
      <TextSections sections={p.sections} updated={p.updated} />
    </>
  );
}
