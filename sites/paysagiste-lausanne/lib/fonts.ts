import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

/**
 * next/font exige des appels statiques : si `theme.fonts` change dans site.config.ts, adapter ces deux déclarations
 * (même nom de police). Les fichiers sont téléchargés au build et servis par le site lui-même : aucun appel à Google
 * Fonts depuis le navigateur du visiteur. Polices variables : pas de liste de graisses (T33).
 */
export const headingFont = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-heading-loaded", display: "swap" });

export const bodyFont = Instrument_Sans({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-body-loaded", display: "swap" });
