import type { Metadata } from "next";
import { Section } from "@/sites/tailleur-luxembourg/components/ui/Section";
import { Button } from "@/sites/tailleur-luxembourg/components/ui/Button";
import { getContent, getLocale } from "@/sites/tailleur-luxembourg/i18n/dictionary";
import { routePath } from "@/sites/tailleur-luxembourg/i18n/routes";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getContent()).notFound.seo.title, robots: { index: false, follow: false } };
}

export default async function NotFound() {
  const lang = await getLocale();
  const c = await getContent(lang);
  return (
    <Section>
      <h1 className="text-h1 font-display">{c.notFound.title}</h1>
      <p className="mt-4 max-w-xl text-lead text-muted">{c.notFound.text}</p>
      <div className="mt-8">
        <Button href={routePath(lang, "home")}>{c.notFound.back}</Button>
      </div>
    </Section>
  );
}
