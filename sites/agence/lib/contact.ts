import { z } from "zod";

/** Pays proposés dans le formulaire (les marchés des démos + « autre pays européen »). */
export const contactCountries = ["FR", "CH", "BE", "other"] as const;

/**
 * Schéma du formulaire de contact, partagé navigateur / serveur (le serveur fait foi). Les erreurs sont des clés de champ,
 * traduites par la page ; `demos` = slugs autorisés pour « démo qui vous intéresse ».
 */
export function contactSchema(demos: readonly string[]) {
  return z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().max(200).regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
    phone: z.string().trim().max(30).refine((v) => v === "" || /^\+?[\d\s().-]{6,30}$/.test(v)),
    business: z.string().trim().max(100),
    country: z.enum(contactCountries),
    demo: z.string().refine((v) => v === "" || demos.includes(v)),
    message: z.string().trim().min(20).max(2000),
    consent: z.literal("on"),
  });
}

export type ContactField = keyof z.infer<ReturnType<typeof contactSchema>>;
export const contactFields: ContactField[] = ["name", "email", "phone", "business", "country", "demo", "message", "consent"];

/** Champs du formulaire (FormData) -> objet à valider ; les champs absents deviennent "". */
export function contactInput(fd: FormData): Record<ContactField, string> {
  return Object.fromEntries(contactFields.map((f) => [f, typeof fd.get(f) === "string" ? (fd.get(f) as string) : ""])) as Record<ContactField, string>;
}

/** Champs en erreur (le premier problème de chaque champ suffit). */
export function contactErrors(issues: { path: PropertyKey[] }[]): ContactField[] {
  return [...new Set(issues.map((i) => i.path[0]).filter((f): f is ContactField => contactFields.includes(f as ContactField)))];
}

/** Délai minimal entre l'affichage du formulaire et l'envoi (anti-robots). */
export const MIN_FILL_MS = 3000;
