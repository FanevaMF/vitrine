/**
 * Site de l'offre : présentation du service et catalogue des démos.
 *
 * Identité PROVISOIRE : le nom, le domaine, les coordonnées et l'identité légale sont à fournir par le porteur du projet
 * (P5, P12). Les valeurs marquées `pending` s'affichent comme « à compléter » ; aucune n'est présentée comme réelle.
 */

export const brand = {
  /** Nom de travail (le nom du projet), à remplacer par le nom commercial de l'offre (P12). */
  name: "Vitrine",
  namePending: true,
  /** Adresse de contact : espace réservé, à remplacer avant toute mise en ligne. */
  email: "contact@votredomaine.fr",
  emailPending: true,
  /** Pays servis aujourd'hui (les démos couvrent ces trois marchés) ; la cible est l'Europe (V47). */
  countries: ["FR", "CH", "BE"] as const,
} as const;

export const settings = {
  locale: "fr-FR",
  /** "simulation" : le formulaire de contact valide tout mais n'envoie rien (P11) · "email" : envoi réel (Resend, à brancher). */
  formMode: "simulation" as "simulation" | "email",
} as const;

/**
 * Palette propre au site de l'offre (V23 : aucune couleur reprise d'une démo). Contrastes calculés (WCAG 2.1) :
 * ink/bg 17,28 · muted/bg 6,58 (bgAlt 5,97, surface 6,88) · blanc/accent 6,66 (accentHover 8,58) · accent/bg 6,36 ·
 * accent/accentSoft 5,66 · accentOnDark/ink 9,77 · onDarkMuted/ink 9,52. Les bordures de champs utilisent `muted` (6,88).
 */
export const theme = {
  colors: {
    ink: "#15161B",
    ink2: "#24262E",
    bg: "#FAFAF7",
    bgAlt: "#F0EFE9",
    surface: "#FFFFFF",
    textMuted: "#575A64",
    border: "#E2E1DA",
    accent: "#2D47E6",
    accentHover: "#2139C4",
    accentSoft: "#E8ECFF",
    accentOnDark: "#AEBBFF",
    onDarkMuted: "#B9BCC6",
    danger: "#B42318",
    success: "#067647",
  },
  /** Polices système en attendant le choix d'une paire (avec les maquettes) : aucune requête, aucun téléchargement. */
  fonts: { heading: "system-ui", body: "system-ui" },
} as const;

export const navigation = [
  { label: "Exemples", href: "/exemples" },
  { label: "Méthode", href: "/methode" },
  { label: "Offres", href: "/offres" },
  { label: "Contact", href: "/contact" },
] as const;
