import { clothIds, cloths, collectionLayout, images, pieceIds, pieces, settings, type PieceId } from "@/sites/tailleur-luxembourg/site.config";
import { localeMeta, type Locale } from "@/sites/tailleur-luxembourg/i18n/config";
import { routePath } from "@/sites/tailleur-luxembourg/i18n/routes";
import type { Content } from "@/sites/tailleur-luxembourg/i18n/content/fr";
import { formatPrice } from "@/sites/tailleur-luxembourg/lib/format";
import type { CollectionItem } from "@/sites/tailleur-luxembourg/components/sections/Collection";
import type { ClothCard } from "@/sites/tailleur-luxembourg/components/sections/Nuancier";
import { fillTemplate } from "@/core/lib/utils";

/** Prix au format de la langue (« 2 400 € », « 2.400 € », « €2,400 »). */
export const price = (lang: Locale, amount: number) => formatPrice(amount, { locale: localeMeta[lang].intl, currency: settings.currency });

/** Adresse de la fiche d'une pièce, slug traduit. */
export const pieceHref = (lang: Locale, c: Content, id: PieceId) => routePath(lang, "bespoke", c.pieces.items[id].slug);

/** Cartes de la collection (accueil et page Collection), dans l'ordre de `pieceIds`. */
export function collectionItems(lang: Locale, c: Content, only: ReadonlyArray<PieceId> = pieceIds): (CollectionItem & { id: PieceId })[] {
  return only.map((id) => {
    const p = pieces[id];
    const t = c.pieces.items[id];
    return {
      id,
      href: pieceHref(lang, c, id),
      number: fillTemplate(c.ui.pieceNumber, { n: pieceIds.indexOf(id) + 1 }),
      name: t.name,
      summary: t.summary,
      image: { src: images[p.image], alt: t.imageAlt, focus: p.focus },
      price: { label: c.ui.from, value: price(lang, p.from) },
      size: only === pieceIds ? collectionLayout[id] : "small",
    };
  });
}

/** Échantillons du nuancier. */
export function clothCards(c: Content): ClothCard[] {
  return clothIds.map((id) => ({ id, ...c.cloths.items[id], weight: `${cloths[id].grams[0]} – ${cloths[id].grams[1]} g/m²`, angle: cloths[id].angle }));
}
