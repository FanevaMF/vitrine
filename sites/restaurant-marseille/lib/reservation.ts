import { z } from "zod";
import { checkSlot, servicesOn } from "@/sites/restaurant-marseille/lib/booking";
import { isValidPhone } from "@/sites/restaurant-marseille/lib/format";
import { booking, pages, settings, uiLabels } from "@/sites/restaurant-marseille/site.config";

const fields = pages.reservation.form.fields;
const errors = uiLabels.form;

/** Délai minimal (ms) entre la délivrance du jeton du formulaire et l'envoi : anti-robots. */
export const MIN_FILL_MS = 3000;
/** Corps maximal accepté par l'API (formulaire texte seul). */
export const MAX_BODY_BYTES = 20 * 1024;
export const MAX_NOTES = 500;

/** Schéma partagé client / serveur (le serveur fait foi, avec sa propre horloge). */
export const reservationSchema = z
  .object({
    date: z.string(),
    service: z.string(),
    time: z.string(),
    guests: z.coerce.number({ error: errors.guestsError }).int(errors.guestsError).min(1, errors.guestsError).max(booking.maxGuests, errors.guestsError),
    name: z.string().trim().min(2, errors.nameError).max(100, errors.nameError),
    phone: z
      .string()
      .trim()
      .max(30, fields.phone.error)
      .refine((v) => isValidPhone(v, settings.country), { message: fields.phone.error }),
    email: z.email(errors.emailError).max(200, errors.emailError),
    occasion: z.string().refine((v) => v === "" || fields.occasion.options.includes(v), { message: errors.occasionError }),
    notes: z.string().trim().max(MAX_NOTES, errors.notesError),
    consent: z.boolean().refine((v) => v === true, { message: errors.consentError }),
    /** Honeypot : doit rester vide. */
    website: z.string().max(0).optional(),
  })
  .superRefine((v, ctx) => {
    const result = checkSlot(booking, { date: v.date, service: v.service, time: v.time });
    if (result === "ok") return;
    if (result === "closed" && servicesOn(booking, v.date).length > 0) {
      ctx.addIssue({ code: "custom", path: ["service"], message: errors.serviceError });
    } else if (result === "invalid-time") {
      ctx.addIssue({ code: "custom", path: ["time"], message: errors.timeError });
    } else if (result === "too-soon") {
      ctx.addIssue({ code: "custom", path: ["time"], message: errors.dateErrors["too-soon"] });
    } else {
      ctx.addIssue({ code: "custom", path: ["date"], message: errors.dateErrors[result] });
    }
  });

export type ReservationInput = z.infer<typeof reservationSchema>;
export type ReservationField = keyof ReservationInput;
export type ReservationErrors = Partial<Record<ReservationField, string>>;

/** Convertit un FormData en objet brut prêt pour reservationSchema. */
export function reservationInputFromFormData(fd: FormData): Record<string, unknown> {
  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" ? v : "";
  };
  return {
    date: str("date"),
    service: str("service"),
    time: str("time"),
    guests: str("guests"),
    name: str("name"),
    phone: str("phone"),
    email: str("email"),
    occasion: str("occasion"),
    notes: str("notes"),
    consent: str("consent") === "on",
    website: str("website"),
  };
}

export function fieldErrorsFromZod(error: z.ZodError): ReservationErrors {
  const out: ReservationErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as ReservationField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
