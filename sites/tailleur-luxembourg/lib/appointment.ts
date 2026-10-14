import { z } from "zod";
import { checkSlot, isValidIsoDate, servicesOn } from "@/sites/tailleur-luxembourg/lib/booking";
import { isValidPhone } from "@/sites/tailleur-luxembourg/lib/format";
import { appointmentPieces, booking, consultationLanguages, settings } from "@/sites/tailleur-luxembourg/site.config";

/**
 * Demande de rendez-vous : schéma PARTAGÉ client / serveur (le serveur fait foi, avec sa propre horloge).
 * Les erreurs sont des CODES, traduits par chaque langue (content.appointment.form.errors) : l'API ne dépend d'aucune langue.
 * La pièce est choisie dans une liste fermée ; la date de l'événement (mariage…) est facultative.
 * Téléphone : numéro luxembourgeois, ou tout numéro international au format +indicatif (clientèle frontalière).
 */

/** Délai minimal (ms) entre la délivrance du jeton du formulaire et l'envoi : anti-robots. */
export const MIN_FILL_MS = 3000;
/** Corps maximal accepté par l'API (formulaire texte seul). */
export const MAX_BODY_BYTES = 20 * 1024;

export const errorCodes = ["required", "piece", "occasion", "eventDate", "language", "invalidDate", "past", "tooFar", "closed", "time", "tooSoon", "name", "phone", "email", "consent"] as const;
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

/** Occasion (facultative) : « aucune » par défaut. */
export const occasions = ["none", "work", "wedding", "event"] as const;
const INTERNATIONAL = /^(\+|00)[1-9]\d{7,14}$/;

export const appointmentSchema = z
  .object({
    piece: z.enum(appointmentPieces, { error: "piece" }),
    occasion: z.enum(occasions, { error: "occasion" }),
    eventDate: z.string().refine((v) => v === "" || isValidIsoDate(v), { message: "eventDate" }),
    language: z.enum(consultationLanguages, { error: "language" }),
    date: z.string().min(1, "required"),
    time: z.string(),
    name: z.string().trim().min(2, "name").max(100, "name"),
    phone: z
      .string()
      .trim()
      .max(30, "phone")
      .refine((v) => isValidPhone(v, settings.country) || INTERNATIONAL.test(v.replace(/[\s.()/-]/g, "")), { message: "phone" }),
    email: z.email("email").max(200, "email"),
    consent: z.boolean().refine((v) => v === true, { message: "consent" }),
    /** Honeypot : doit rester vide. */
    website: z.string().max(0).optional(),
  })
  .superRefine((v, ctx) => {
    if (v.eventDate && v.date && v.eventDate < v.date) ctx.addIssue({ code: "custom", path: ["eventDate"], message: "eventDate" });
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
    piece: str("piece"),
    occasion: str("occasion") || "none",
    eventDate: str("eventDate"),
    language: str("language"),
    date: str("date"),
    time: str("time"),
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
