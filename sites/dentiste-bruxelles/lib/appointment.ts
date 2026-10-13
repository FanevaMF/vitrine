import { z } from "zod";
import { checkSlot, servicesOn } from "@/sites/dentiste-bruxelles/lib/booking";
import { isValidPhone } from "@/sites/dentiste-bruxelles/lib/format";
import { appointmentReasons, booking, consultationLanguages, settings } from "@/sites/dentiste-bruxelles/site.config";

/**
 * Demande de rendez-vous : schéma PARTAGÉ client / serveur (le serveur fait foi, avec sa propre horloge).
 * Les erreurs sont des CODES, traduits par chaque langue (content.appointment.form.errors) : l'API ne dépend d'aucune langue.
 * Aucun champ libre de santé (art. 9 RGPD, D4-9) : le motif est choisi dans une liste fermée.
 */

/** Délai minimal (ms) entre la délivrance du jeton du formulaire et l'envoi : anti-robots. */
export const MIN_FILL_MS = 3000;
/** Corps maximal accepté par l'API (formulaire texte seul). */
export const MAX_BODY_BYTES = 20 * 1024;

export const errorCodes = ["required", "reason", "language", "invalidDate", "past", "tooFar", "closed", "time", "tooSoon", "name", "phone", "email", "consent"] as const;
export type ErrorCode = (typeof errorCodes)[number];

const slotError: Record<string, { path: "date" | "time"; code: ErrorCode }> = {
  "invalid-date": { path: "date", code: "invalidDate" },
  past: { path: "date", code: "past" },
  "too-far": { path: "date", code: "tooFar" },
  closed: { path: "date", code: "closed" },
  "invalid-time": { path: "time", code: "time" },
  "too-soon": { path: "time", code: "tooSoon" },
};

/** Plage (matin, après-midi…) qui contient cette heure à cette date. */
export function serviceForSlot(date: string, time: string): string | undefined {
  return servicesOn(booking, date).find((s) => s.slots.includes(time))?.id;
}

export const appointmentSchema = z
  .object({
    reason: z.enum(appointmentReasons, { error: "reason" }),
    language: z.enum(consultationLanguages, { error: "language" }),
    date: z.string().min(1, "required"),
    time: z.string(),
    firstVisit: z.boolean(),
    calm: z.boolean(),
    name: z.string().trim().min(2, "name").max(100, "name"),
    phone: z
      .string()
      .trim()
      .max(30, "phone")
      .refine((v) => isValidPhone(v, settings.country), { message: "phone" }),
    email: z.email("email").max(200, "email"),
    consent: z.boolean().refine((v) => v === true, { message: "consent" }),
    /** Honeypot : doit rester vide. */
    website: z.string().max(0).optional(),
  })
  .superRefine((v, ctx) => {
    if (!v.date) return;
    const service = serviceForSlot(v.date, v.time) ?? servicesOn(booking, v.date)[0]?.id ?? "";
    const result = checkSlot(booking, { date: v.date, service, time: v.time });
    if (result === "ok") return;
    const e = slotError[result];
    ctx.addIssue({ code: "custom", path: [e.path], message: e.code });
  });

export type AppointmentInput = z.infer<typeof appointmentSchema>;
export type AppointmentField = keyof AppointmentInput;
export type AppointmentErrors = Partial<Record<AppointmentField, ErrorCode>>;

/** Convertit un FormData en objet brut prêt pour appointmentSchema. */
export function appointmentInputFromFormData(fd: FormData): Record<string, unknown> {
  const str = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" ? v : "";
  };
  return {
    reason: str("reason"),
    language: str("language"),
    date: str("date"),
    time: str("time"),
    firstVisit: str("firstVisit") === "yes",
    calm: str("calm") === "on",
    name: str("name"),
    phone: str("phone"),
    email: str("email"),
    consent: str("consent") === "on",
    website: str("website"),
  };
}

export function fieldErrorsFromZod(error: z.ZodError): AppointmentErrors {
  const out: AppointmentErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as AppointmentField | undefined;
    const code = (errorCodes as readonly string[]).includes(issue.message) ? (issue.message as ErrorCode) : "required";
    if (key && !out[key]) out[key] = code;
  }
  return out;
}
