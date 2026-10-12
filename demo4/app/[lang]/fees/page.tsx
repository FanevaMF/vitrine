import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageIntro } from "@/components/sections/PageIntro";
import { TextSections } from "@/components/sections/TextSections";
import { getContent, getLocale } from "@/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/i18n/routes";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).fees.seo, lang, paths: pathsInAllLocales("fees") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.fees;
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.fees, href: routePath(lang, "fees") }]} />
      <PageIntro title={p.h1} intro={p.intro} />
      <TextSections sections={p.sections} note={p.note} />
    </>
  );
}
