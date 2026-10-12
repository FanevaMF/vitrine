import { Atkinson_Hyperlegible_Next, Outfit } from "next/font/google";

/**
 * next/font exige des appels statiques : si `theme.fonts` change dans site.config.ts, adapter ces deux déclarations.
 * Les fichiers sont téléchargés au build et servis par le site lui-même : aucun appel à Google Fonts depuis le navigateur
 * du visiteur. Polices variables : pas de liste de graisses (T33).
 * Atkinson Hyperlegible Next : conçue pour la lisibilité (malvoyance, lecture en seconde langue).
 */
export const headingFont = Outfit({ subsets: ["latin"], variable: "--font-heading-loaded", display: "swap" });

export const bodyFont = Atkinson_Hyperlegible_Next({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-body-loaded", display: "swap" });
