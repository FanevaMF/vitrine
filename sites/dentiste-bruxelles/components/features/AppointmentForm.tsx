"use client";

import { SITE_BASE } from "@/sites/dentiste-bruxelles/base";

import Link from "next/link";
import { CircleAlert, CircleCheck } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { addDays, checkSlot, nowInZone, servicesOn } from "@/sites/dentiste-bruxelles/lib/booking";
import { formatTime } from "@/sites/dentiste-bruxelles/lib/format";
import { appointmentInputFromFormData, appointmentSchema, fieldErrorsFromZod, type AppointmentErrors, type AppointmentField } from "@/sites/dentiste-bruxelles/lib/appointment";
import { appointmentReasons, booking, consultationLanguages, settings } from "@/sites/dentiste-bruxelles/site.config";
import type { Content } from "@/sites/dentiste-bruxelles/i18n/content/fr";
import type { Locale } from "@/sites/dentiste-bruxelles/i18n/config";

type Props = {
  labels: Content["appointment"]["form"];
  lang: Locale;
  headingId: string;
  privacyHref: string;
  /** Mode simulation (démo) : la confirmation précise qu'aucune donnée n'a été transmise. */
  simulated: boolean;
};

type Status = "idle" | "sending" | "success" | "error";

const field =
  "mt-1.5 block min-h-13 w-full rounded-(--radius-m) border-[1.5px] border-line bg-surface px-4 py-3 text-ink transition-colors duration-(--dur-fast) placeholder:text-muted focus-visible:border-accent aria-[invalid=true]:border-danger";
const chip =
  "relative inline-flex min-h-12 cursor-pointer items-center rounded-full border-[1.5px] border-line bg-surface px-5 transition-colors duration-(--dur-fast) has-checked:border-accent has-checked:bg-accent-soft has-checked:font-bold has-checked:text-accent has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent hover:border-accent";

/**
 * Demande de rendez-vous. Validation zod identique à celle du serveur (lib/appointment.ts), erreurs traduites ici ;
 * créneaux calculés depuis les règles d'ouverture (lib/booking.ts) pour la date choisie. Aucun champ de santé.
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
      <p id={errId(name)} className="mt-2 flex items-start gap-2 text-sm font-bold text-danger">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {labels.errors[errors[name]!]}
      </p>
    ) : null;
  const aria = (name: AppointmentField) => ({ "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? errId(name) : undefined, "data-field": name });
  const req = <span aria-hidden="true"> *</span>;
  const group = (name: AppointmentField, legend: string, children: ReactNode) => (
    <fieldset aria-describedby={errors[name] ? errId(name) : undefined}>
      <legend className="font-bold">
        {legend}
        {req}
      </legend>
      <div className="mt-2.5 flex flex-wrap gap-2.5">{children}</div>
      {err(name)}
    </fieldset>
  );

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-(--radius-l) bg-accent-soft p-8 outline-none">
        <p className="flex items-center gap-3 font-display text-2xl font-medium text-brand">
          <CircleCheck aria-hidden="true" className="size-8 text-accent" />
          {labels.success.title}
        </p>
        <p className="mt-3">{labels.success.text}</p>
        {simulated ? <p className="mt-3 text-sm text-muted">{labels.simulation}</p> : null}
      </div>
    );
  }

  const section = "space-y-6 rounded-(--radius-l) bg-surface p-6 shadow-soft md:p-8";
  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={headingId} className="space-y-6">
      <div className={section}>
        <h2 className="text-h3">{labels.sections.what}</h2>
        {group(
          "reason",
          labels.reason,
          appointmentReasons.map((r, i) => (
            <label key={r} className={chip}>
              <input type="radio" name="reason" value={r} className="sr-only" {...(i === 0 ? aria("reason") : {})} />
              {labels.reasons[r]}
            </label>
          )),
        )}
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
        <fieldset>
          <legend className="font-bold">{labels.firstVisit}</legend>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {(["yes", "no"] as const).map((v) => (
              <label key={v} className={chip}>
                <input type="radio" name="firstVisit" value={v} defaultChecked={v === "yes"} className="sr-only" />
                {labels[v]}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="flex items-start gap-3">
          <input name="calm" type="checkbox" className="mt-1 size-5 shrink-0 accent-accent" />
          <span>{labels.calm}</span>
        </label>
      </div>

      <div className={section}>
        <h2 className="text-h3">{labels.sections.when}</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="appt-date" className="font-bold">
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
            <label htmlFor="appt-time" className="font-bold">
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
            <label htmlFor="appt-name" className="font-bold">
              {labels.name}
              {req}
            </label>
            <input id="appt-name" name="name" type="text" autoComplete="name" className={field} {...aria("name")} />
            {err("name")}
          </div>
          <div>
            <label htmlFor="appt-phone" className="font-bold">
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
            <label htmlFor="appt-email" className="font-bold">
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
            <input name="consent" type="checkbox" className="mt-1 size-5 shrink-0 accent-accent" {...aria("consent")} />
            <span>
              {labels.consent}{" "}
              <Link href={privacyHref} className="font-bold text-accent underline underline-offset-2">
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
        className="btn-fill relative inline-flex min-h-13 w-full items-center justify-center rounded-full bg-accent px-8 font-bold text-white shadow-float transition-transform duration-(--dur-base) ease-(--ease-out) [--fill:var(--accent-hover)] hover:-translate-y-0.5 disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? labels.sending : labels.submit}
      </button>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status === "error" ? (
          <p className="flex items-start gap-2 font-bold text-danger">
            <CircleAlert aria-hidden="true" className="mt-1 size-5 shrink-0" />
            {labels.error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
