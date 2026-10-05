import { FinalCta } from "@/components/sections/FinalCta";
import type { Locale } from "@/i18n/config";
import type { Content } from "@/i18n/content/fr";
import { routePath } from "@/i18n/routes";
import { phoneHref } from "@/site.config";

/** Appel final commun aux pages intérieures (devis ou téléphone). */
export function PageFinalCta({ lang, c, id = "page-cta" }: { lang: Locale; c: Content; id?: string }) {
  return (
    <FinalCta
      id={id}
      title={c.home.finalCta.title}
      text={c.home.finalCta.text}
      primaryCta={{ label: c.home.finalCta.primaryCta, href: routePath(lang, "quote") }}
      secondaryCta={{ label: c.home.finalCta.secondaryCta, href: phoneHref(routePath(lang, "contact")) }}
    />
  );
}
