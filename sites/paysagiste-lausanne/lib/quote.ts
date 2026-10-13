import { z } from "zod";
import { quoteOptions, communes, settings } from "@/sites/paysagiste-lausanne/site.config";
import { isValidPhone } from "@/sites/paysagiste-lausanne/lib/format";

/**
 * Validation du devis, PARTAGÉE client / serveur (le serveur fait foi). Les messages d'erreur sont des CODES, pas du
 * texte : chaque langue affiche son propre message (content.quote.form.errors) et l'API reste indépendante de la langue.
 */
export type QuoteErrorCode = "required" | "name" | "email" | "phone" | "description" | "consent" | "photoType" | "photoSize" | "photoCount";

/** Délai minimal (ms) entre la délivrance du jeton et l'envoi : anti-robots. */
export const MIN_FILL_MS = 3000;
/** Corps total plafonné : photos + marge pour les champs texte et l'enveloppe multipart. */
export const MAX_BODY_BYTES = quoteOptions.maxPhotosBytes + 100 * 1024;
export const ACCEPTED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

const oneOf = <T extends string>(values: ReadonlyArray<T>) => z.string().refine((v): v is T => (values as ReadonlyArray<string>).includes(v), { message: "required" });
const budgetKeys = quoteOptions.budgets.map((b) => b.key);

export const quoteSchema = z.object({
  projectType: oneOf(quoteOptions.projectTypes),
  /** Une commune de la liste, ou « other ». */
  commune: oneOf([...communes, "other"]),
  size: oneOf(quoteOptions.sizes),
  budget: oneOf(budgetKeys),
  timing: oneOf(quoteOptions.timings),
  description: z.string().trim().min(10, "description").max(2000, "description"),
  name: z.string().trim().min(2, "name").max(100, "name"),
  email: z.email("email").max(200, "email"),
  /** Facultatif ; s'il est rempli, il doit être un numéro suisse valide. */
  phone: z.string().trim().max(30, "phone").refine((v) => v === "" || isValidPhone(v, settings.country), { message: "phone" }),
  consent: z.boolean().refine((v) => v === true, { message: "consent" }),
  /** Honeypot : doit rester vide. */
  website: z.string().max(0).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
export type QuoteFieldErrors = Partial<Record<keyof QuoteInput | "photos", QuoteErrorCode>>;

export function quoteInputFromFormData(fd: FormData): Record<string, unknown> {
  const str = (k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string) : "");
  return {
    projectType: str("projectType"),
    commune: str("commune"),
    size: str("size"),
    budget: str("budget"),
    timing: str("timing"),
    description: str("description"),
    name: str("name"),
    email: str("email"),
    phone: str("phone"),
    consent: str("consent") === "on",
    website: str("website"),
  };
}

export function fieldErrorsFromZod(error: z.ZodError): QuoteFieldErrors {
  const out: QuoteFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof QuoteInput | undefined;
    if (key && !out[key]) out[key] = issue.message as QuoteErrorCode;
  }
  return out;
}

/** Signature des fichiers (le type MIME annoncé par le client ne prouve rien). */
function sniff(bytes: Uint8Array): (typeof ACCEPTED_PHOTO_TYPES)[number] | null {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return "image/webp";
  return null;
}

/** Code d'erreur, ou null si les photos sont absentes ou valides (nombre, taille totale, type réel). */
export async function validatePhotos(files: File[]): Promise<QuoteErrorCode | null> {
  const real = files.filter((f) => f.size > 0);
  if (real.length === 0) return null;
  if (real.length > quoteOptions.maxPhotos) return "photoCount";
  if (real.reduce((n, f) => n + f.size, 0) > quoteOptions.maxPhotosBytes) return "photoSize";
  for (const f of real) {
    if (!(ACCEPTED_PHOTO_TYPES as readonly string[]).includes(f.type)) return "photoType";
    const head = new Uint8Array(await f.slice(0, 12).arrayBuffer());
    if (!sniff(head)) return "photoType";
  }
  return null;
}
