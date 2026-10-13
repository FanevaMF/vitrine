import { quoteOptions, communes, settings } from "@/sites/paysagiste-lausanne/site.config";
import { localeMeta, type Locale } from "@/sites/paysagiste-lausanne/i18n/config";
import { formatPrice } from "@/sites/paysagiste-lausanne/lib/format";
import { fillTemplate } from "@/core/lib/utils";
import type { Content } from "@/sites/paysagiste-lausanne/i18n/content/fr";

export type Option = { value: string; label: string };

/** Listes d'options du formulaire de devis dans la langue de la page (budgets formatés en CHF, hors TVA). */
export function quoteOptionLists(lang: Locale, c: Content) {
  const f = c.quote.form.fields;
  const money = (n: number) => formatPrice(n, { locale: localeMeta[lang].intl, currency: settings.currency });
  return {
    projectTypes: quoteOptions.projectTypes.map((v) => ({ value: v, label: f.projectType.options[v] })),
    communes: [...communes.map((v) => ({ value: v, label: v })), { value: "other", label: f.commune.other }],
    sizes: quoteOptions.sizes.map((v) => ({ value: v, label: f.size.options[v] })),
    budgets: quoteOptions.budgets.map((b) => ({
      value: b.key,
      label:
        b.min === undefined && b.max === undefined
          ? f.budget.unknown
          : b.min === undefined
            ? fillTemplate(f.budget.lt, { max: money(b.max!) })
            : b.max === undefined
              ? fillTemplate(f.budget.gt, { min: money(b.min) })
              : fillTemplate(f.budget.range, { min: money(b.min), max: money(b.max) }),
    })),
    timings: quoteOptions.timings.map((v) => ({ value: v, label: f.timing.options[v] })),
  };
}
