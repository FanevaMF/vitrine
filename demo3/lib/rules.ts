import { ruleIds, ruleSources, type RuleId } from "@/site.config";
import type { Content } from "@/i18n/content/fr";

/** Règles à afficher (texte de la langue + lien officiel). Sans `ids` : toutes les règles. */
export function ruleItems(c: Content, ids: ReadonlyArray<RuleId> = ruleIds) {
  return ids.map((id) => ({ id, ...c.rules.items[id], url: ruleSources[id] }));
}
