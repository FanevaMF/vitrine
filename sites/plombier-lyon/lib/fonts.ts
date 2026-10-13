import { Inter, Montserrat } from "next/font/google";

/**
 * next/font exige des appels statiques : si `theme.fonts` change dans site.config.ts,
 * adapter ces deux déclarations (même nom de police).
 */
export const headingFont = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading-loaded",
  display: "swap",
});

export const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body-loaded",
  display: "swap",
});
