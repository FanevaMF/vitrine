"use client";

import { SITE_BASE } from "@/sites/tailleur-luxembourg/base";

import Link from "next/link";
import { CircleAlert, CircleCheck } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { addDays, checkSlot, nowInZone, servicesOn } from "@/sites/tailleur-luxembourg/lib/booking";
import { formatTime } from "@/sites/tailleur-luxembourg/lib/format";
import { appointmentInputFromFormData, appointmentSchema, fieldErrorsFromZod, occasions, type AppointmentErrors, type AppointmentField } from "@/sites/tailleur-luxembourg/lib/appointment";
import { appointmentPieces, booking, consultationLanguages, settings } from "@/sites/tailleur-luxembourg/site.config";
import type { Content } from "@/sites/tailleur-luxembourg/i18n/content/fr";
import type { Locale } from "@/sites/tailleur-luxembourg/i18n/config";

type Props = {
  labels: Content["appointment"]["form"];
  lang: Locale;
  headingId: string;
  privacyHref: string;
  /** Mode simulation (démo) : la confirmation précise qu'aucune donnée n'a été transmise. */
  simulated: boolean;
};

type Status = "idle" | "sending" | "success" | "error";

/** Contours des champs en textMuted (7,08:1 sur la nuit) : au-delà du 3:1 exigé pour les composants (WCAG 1.4.11). */
const field =
  "mt-1.5 block min-h-13 w-full border border-muted bg-page px-4 py-3 text-ink transition-colors duration-(--dur-fast) placeholder:text-muted focus-visible:border-accent aria-[invalid=true]:border-danger [color-scheme:dark]";
const chip =
  "relative inline-flex min-h-12 cursor-pointer items-center rounded-full border border-muted px-5 text-[0.95rem] transition-colors duration-(--dur-fast) has-checked:border-accent has-checked:bg-accent has-checked:font-semibold has-checked:text-night has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent hover:border-accent";

/**
 * Demande de rendez-vous. Validation zod identique à celle du serveur (lib/appointment.ts), erreurs traduites ici ;
 * créneaux calculés depuis les règles d'ouverture (lib/booking.ts) pour la date choisie.
 */
export function AppointmentForm({ labels, lang, headingId, privacyHref, simulated }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<AppointmentErrors>({});
  const [date, setDate] = useState("");
  const formToken = useRef("");
  const statusRef = useRef<HTMLDivElement>(null);
  const today = useMemo(() => nowInZone(booking.timeZone).date, []);

  async function refreshToken() {
    try {
      const res = await fetch(`${SITE_BASE}/api/form-token`, { cache: "no-store" });
      const data: unknown = res.ok ? await res.json() : null;
      formToken.current = data && typeof data === "object" && "token" in data && typeof data.token === "string" ? data.token : "";
    } catch {
      formToken.current = "";
    }
  }
  useEffect(() => {
    void refreshToken();
  }, []);

  /** Heures encore réservables à la date choisie. */
  const slots = useMemo(() => {
    if (!date) return [];
    return servicesOn(booking, date).flatMap((s) => s.slots.filter((time) => checkSlot(booking, { date, service: s.id, time }) === "ok"));
  }, [date]);

  const focusFirst = (errs: AppointmentErrors) => {
    const first = Object.keys(errs)[0];
    if (first) requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus());
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("formToken", formToken.current);
    const parsed = appointmentSchema.safeParse(appointmentInputFromFormData(fd));
    const local = parsed.success ? {} : fieldErrorsFromZod(parsed.error);
    setErrors(local);
    if (Object.keys(local).length > 0) return focusFirst(local);

    setStatus("sending");
    try {
      const res = await fetch(`${SITE_BASE}/api/appointment`, { method: "POST", body: fd });
      if (res.ok) {
        setStatus("success");
      } else {
        const data: unknown = await res.json().catch(() => null);
        const body = data && typeof data === "object" ? (data as { code?: unknown; errors?: AppointmentErrors }) : {};
        if (body.code === "token") void refreshToken();
        if (body.errors && Object.keys(body.errors).length > 0) {
          setErrors(body.errors);
          setStatus("idle");
          return focusFirst(body.errors);
        }
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const errId = (name: AppointmentField) => `appt-${name}-error`;
  const err = (name: AppointmentField) =>
    errors[name] ? (
      <p id={errId(name)} className="mt-2 flex items-start gap-2 text-sm font-semibold text-danger">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {labels.errors[errors[name]!]}
      </p>
    ) : null;
  const aria = (name: AppointmentField) => ({ "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? errId(name) : undefined, "data-field": name });
  const req = <span aria-hidden="true"> *</span>;
  const group = (name: AppointmentField, legend: string, children: ReactNode) => (
    <fieldset aria-describedby={errors[name] ? errId(name) : undefined}>
      <legend className="font-semibold">
        {legend}
        {req}
      </legend>
      <div className="mt-2.5 flex flex-wrap gap-2.5">{children}</div>
      {err(name)}
    </fieldset>
  );

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border border-accent/50 bg-alt p-8 outline-none">
        <p className="flex items-center gap-3 font-display text-2xl">
          <CircleCheck aria-hidden="true" className="size-8 text-accent" />
          {labels.success.title}
        </p>
        <p className="mt-3">{labels.success.text}</p>
        {simulated ? <p className="mt-3 text-sm text-muted">{labels.simulation}</p> : null}
      </div>
    );
  }

  const section = "space-y-6 border-t border-accent/30 bg-alt p-6 md:p-8";
  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={headingId} className="space-y-6">
      <div className={section}>
        <h2 className="text-h3">{labels.sections.what}</h2>
        {group(
          "piece",
          labels.piece,
          appointmentPieces.map((r, i) => (
            <label key={r} className={chip}>
              <input type="radio" name="piece" value={r} className="sr-only" {...(i === 0 ? aria("piece") : {})} />
              {labels.pieces[r]}
            </label>
          )),
        )}
        <fieldset aria-describedby={errors.occasion ? errId("occasion") : undefined}>
          <legend className="font-semibold">{labels.occasion}</legend>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {occasions.map((o, i) => (
              <label key={o} className={chip}>
                <input type="radio" name="occasion" value={o} defaultChecked={o === "none"} className="sr-only" {...(i === 0 ? aria("occasion") : {})} />
                {labels.occasions[o]}
              </label>
            ))}
          </div>
          {err("occasion")}
        </fieldset>
        <div className="max-w-xs">
          <label htmlFor="appt-event" className="font-semibold">
            {labels.eventDate}
          </label>
          <input id="appt-event" name="eventDate" type="date" min={today} aria-describedby={`appt-event-help${errors.eventDate ? ` ${errId("eventDate")}` : ""}`} aria-invalid={errors.eventDate ? true : undefined} data-field="eventDate" className={field} />
          <p id="appt-event-help" className="mt-1.5 text-sm text-muted">
            {labels.eventDateHelp}
          </p>
          {err("eventDate")}
        </div>
        {group(
          "language",
          labels.language,
          consultationLanguages.map((l, i) => (
            <label key={l} className={chip}>
              <input type="radio" name="language" value={l} defaultChecked={l === lang} className="sr-only" {...(i === 0 ? aria("language") : {})} />
              {labels.languages[l]}
            </label>
          )),
        )}
      </div>

      <div className={section}>
        <h2 className="text-h3">{labels.sections.when}</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="appt-date" className="font-semibold">
              {labels.date}
              {req}
            </label>
            <input
              id="appt-date"
              name="date"
              type="date"
              min={today}
              max={addDays(today, booking.maxDaysAhead)}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={field}
              {...aria("date")}
            />
            {err("date")}
          </div>
          <div>
            <label htmlFor="appt-time" className="font-semibold">
              {labels.time}
              {req}
            </label>
            <select id="appt-time" name="time" defaultValue="" key={date} disabled={!date || slots.length === 0} className={`${field} disabled:opacity-60`} {...aria("time")}>
              <option value="" disabled>
                {!date ? labels.chooseDate : slots.length === 0 ? labels.noSlot : labels.choose}
              </option>
              {slots.map((t) => (
                <option key={t} value={t}>
                  {formatTime(t, settings.country)}
                </option>
              ))}
            </select>
            {date && slots.length === 0 ? <p className="mt-2 text-sm text-muted">{labels.noSlot}</p> : null}
            {err("time")}
          </div>
        </div>
      </div>

      <div className={section}>
        <h2 className="text-h3">{labels.sections.who}</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="appt-name" className="font-semibold">
              {labels.name}
              {req}
            </label>
            <input id="appt-name" name="name" type="text" autoComplete="name" className={field} {...aria("name")} />
            {err("name")}
          </div>
          <div>
            <label htmlFor="appt-phone" className="font-semibold">
              {labels.phone}
              {req}
            </label>
            <input id="appt-phone" name="phone" type="tel" autoComplete="tel" aria-describedby={`appt-phone-help${errors.phone ? ` ${errId("phone")}` : ""}`} aria-invalid={errors.phone ? true : undefined} data-field="phone" className={field} />
            <p id="appt-phone-help" className="mt-1.5 text-sm text-muted">
              {labels.phoneHelp}
            </p>
            {err("phone")}
          </div>
          <div>
            <label htmlFor="appt-email" className="font-semibold">
              {labels.email}
              {req}
            </label>
            <input id="appt-email" name="email" type="email" autoComplete="email" className={field} {...aria("email")} />
            {err("email")}
          </div>
        </div>

        {/* Honeypot : masqué visuellement et pour les technologies d'assistance. */}
        <div aria-hidden="true" className="absolute -left-[9999px] size-0 overflow-hidden">
          <label>
            {labels.honeypot}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div>
          <label className="flex items-start gap-3">
            <input name="consent" type="checkbox" className="mt-1 size-5 shrink-0 accent-(--accent)" {...aria("consent")} />
            <span>
              {labels.consent}{" "}
              <Link href={privacyHref} className="font-semibold text-accent underline underline-offset-2">
                {labels.consentLink}
              </Link>
              {req}
            </span>
          </label>
          {err("consent")}
        </div>
        <p className="text-sm text-muted">
          <span aria-hidden="true">* </span>
          {labels.required}
        </p>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-gold relative inline-flex min-h-13 w-full items-center justify-center bg-accent px-8 font-semibold tracking-[0.04em] text-night [--fill:var(--accent-hover)] disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? labels.sending : labels.submit}
      </button>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status === "error" ? (
          <p className="flex items-start gap-2 font-semibold text-danger">
            <CircleAlert aria-hidden="true" className="mt-1 size-5 shrink-0" />
            {labels.error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
