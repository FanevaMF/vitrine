import { z } from "zod";
import { postalCodeRegex, isValidPhone } from "@/sites/plombier-lyon/lib/format";
import { pages, settings, uiLabels } from "@/sites/plombier-lyon/site.config";

const fields = pages.contact.form.fields;
const errors = uiLabels.form;

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
/** Délai minimal (ms) entre la délivrance du jeton du formulaire et l'envoi : anti-robots. */
export const MIN_FILL_MS = 3000;

const urgencyValues = fields.urgency.options.map((o) => o.value);

/** Schéma partagé client / serveur (le serveur fait foi). La photo est validée à part. */
export const quoteSchema = z.object({
  workType: z.string().refine((v) => fields.workType.options.includes(v), { message: errors.required }),
  urgency: z.string().refine((v) => urgencyValues.includes(v), { message: errors.required }),
  description: z.string().trim().min(10, errors.descriptionError).max(2000, errors.descriptionError),
  name: z.string().trim().min(2, errors.nameError).max(100, errors.nameError),
  postalCode: z
    .string()
    .trim()
    .regex(postalCodeRegex(settings.country), fields.postalCode.error),
  phone: z
    .string()
    .trim()
    .max(30, fields.phone.error)
    .refine((v) => isValidPhone(v, settings.country), { message: fields.phone.error }),
  email: z.union([z.literal(""), z.email(errors.emailError).max(200, errors.emailError)]),
  consent: z.boolean().refine((v) => v === true, { message: errors.consentError }),
  /** Honeypot : doit rester vide. */
  website: z.string().max(0).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
export type QuoteFieldErrors = Partial<Record<keyof QuoteInput | "photo", string>>;

/** Convertit un FormData en objet brut prêt pour quoteSchema. */
export function quoteInputFromFormData(fd: FormData): Record<string, unknown> {
  const str = (k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string) : "");
  return {
    workType: str("workType"),
    urgency: str("urgency"),
    description: str("description"),
    name: str("name"),
    postalCode: str("postalCode"),
    phone: str("phone"),
    email: str("email"),
    consent: str("consent") === "on",
    website: str("website"),
    formToken: str("formToken"),
  };
}

/** Retourne un message d'erreur, ou null si la photo est absente ou valide. */
export function validatePhoto(file: File | null): string | null {
  if (!file || file.size === 0) return null;
  if (!(ACCEPTED_PHOTO_TYPES as readonly string[]).includes(file.type)) return errors.photoTypeError;
  if (file.size > MAX_PHOTO_BYTES) return errors.photoSizeError;
  return null;
}

export function fieldErrorsFromZod(error: z.ZodError): QuoteFieldErrors {
  const out: QuoteFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof QuoteInput | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
