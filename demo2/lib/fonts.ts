import { Cormorant_Garamond, Jost } from "next/font/google";

/**
 * next/font exige des appels statiques : si `theme.fonts` change dans site.config.ts,
 * adapter ces deux déclarations (même nom de police). Les fichiers sont téléchargés au build et servis
 * par le site lui-même : aucun appel à Google Fonts depuis le navigateur du visiteur.
 */
export const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-heading-loaded",
  display: "swap",
});

/** Jost est une police variable : chargée sans liste de graisses (un seul fichier couvre 400 et 500). */
export const bodyFont = Jost({
  subsets: ["latin"],
  variable: "--font-body-loaded",
  display: "swap",
});
