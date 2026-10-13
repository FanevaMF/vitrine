/**
 * Préfixe des adresses de ce site dans l'application commune : toutes ses pages, images et API vivent sous SITE_BASE.
 * Importé par next.config.ts et proxy.ts (via sites/registry.ts) : aucun alias « @/ » ici.
 */
export const SITE_SLUG = "restaurant-marseille";
export const SITE_BASE = `/demo/${SITE_SLUG}` as const;
