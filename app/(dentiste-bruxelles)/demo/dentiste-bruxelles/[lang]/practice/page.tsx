import type { Metadata } from "next";
import { LogoMark } from "@/sites/dentiste-bruxelles/components/brand/LogoMark";
import { Breadcrumb } from "@/sites/dentiste-bruxelles/components/ui/Breadcrumb";
import { Reveal } from "@/sites/dentiste-bruxelles/components/ui/Reveal";
import { Section, SectionHead } from "@/sites/dentiste-bruxelles/components/ui/Section";
import { FinalCta } from "@/sites/dentiste-bruxelles/components/sections/FinalCta";
import { Gallery } from "@/sites/dentiste-bruxelles/components/sections/Gallery";
import { PageIntro } from "@/sites/dentiste-bruxelles/components/sections/PageIntro";
import { galleryKeys, images } from "@/sites/dentiste-bruxelles/site.config";
import { getContent, getLocale } from "@/sites/dentiste-bruxelles/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/dentiste-bruxelles/i18n/routes";
import { buildMetadata } from "@/sites/dentiste-bruxelles/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).practice.seo, lang, paths: pathsInAllLocales("practice") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.practice;
  const [g0, g1, g2, g3] = galleryKeys.map((k) => ({ src: images[k], ...c.home.gallery.items[k] }));
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.practice, href: routePath(lang, "practice") }]} />
      <PageIntro title={p.h1} intro={p.intro} />
      <Section labelledBy="practice-team" className="pt-0 md:pt-0">
        <SectionHead id="practice-team" title={p.teamTitle} text={p.teamIntro} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {p.team.map((m, i) => (
            <Reveal as="li" key={`${m.role}-${i}`} index={i % 3} className="rounded-(--radius-l) bg-surface p-7 shadow-soft">
              {/* Pas de portrait (D4-6) : la sphère du logo tient lieu d'avatar. */}
              <LogoMark className="size-14" />
              <h3 className="mt-5 text-h3">{m.role}</h3>
              <p className="mt-2 font-bold text-accent">{m.langs}</p>
              <p className="mt-1 text-muted">{m.days}</p>
            </Reveal>
          ))}
        </ul>
      </Section>
      <Section labelledBy="practice-place" tone="white" className="rounded-t-(--radius-xl)">
        <SectionHead id="practice-place" title={p.placeTitle} text={p.placeText} />
        <Gallery items={[g0, g1, g2, g3]} />
      </Section>
      <FinalCta id="practice-cta" title={c.home.final.title} highlight={c.home.final.highlight} text={c.home.final.text} primary={{ label: c.ctas.appointment, href: routePath(lang, "appointment") }} />
    </>
  );
}
