import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";

/**
 * next/font exige des appels statiques : si `theme.fonts` change dans site.config.ts, adapter ces deux déclarations.
 * Les fichiers sont téléchargés au build et servis par le site lui-même : aucun appel à Google Fonts depuis le navigateur
 * du visiteur. Polices variables : pas de liste de graisses (T33).
 * Bodoni Moda : didone de magazine de mode (titres, italique pour les accents) ; Hanken Grotesk : texte et interface.
 */
export const headingFont = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-heading-loaded", display: "swap" });

export const bodyFont = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body-loaded", display: "swap" });
