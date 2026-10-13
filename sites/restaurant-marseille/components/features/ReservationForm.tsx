"use client";

import { SITE_BASE } from "@/sites/restaurant-marseille/base";

import Link from "next/link";
import { CircleAlert, CircleCheck } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { addDays, nowInZone, servicesOn, type BookingRules } from "@/sites/restaurant-marseille/lib/booking";
import { formatIsoDate, formatTime, type Country } from "@/sites/restaurant-marseille/lib/format";
import { fieldErrorsFromZod, reservationInputFromFormData, reservationSchema, MAX_NOTES, type ReservationErrors, type ReservationField } from "@/sites/restaurant-marseille/lib/reservation";
import { fillTemplate } from "@/core/lib/utils";
import type { pages, uiLabels } from "@/sites/restaurant-marseille/site.config";

type FormConfig = (typeof pages)["reservation"]["form"];
type FormLabels = (typeof uiLabels)["form"];

type Props = {
  form: FormConfig;
  labels: FormLabels;
  rules: BookingRules;
  country: Country;
  locale: string;
  /** Titre de section (h2) géré par la page : id du titre pour aria-labelledby. */
  headingId: string;
};

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "mt-1.5 block min-h-12 w-full rounded-(--radius-control) border-2 border-muted bg-surface px-4 py-2.5 text-ink transition-colors duration-(--dur-fast) placeholder:text-muted focus-visible:border-accent aria-[invalid=true]:border-danger";

const fieldId = (name: ReservationField) => `resa-${name}`;

/** L'horloge n'émet pas d'événement : la valeur est relue à chaque rendu. */
const noSubscription = () => () => {};

export function ReservationForm({ form, labels, rules, country, locale, headingId }: Props) {
  const f = form.fields;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [date, setDate] = useState("");
  const [service, setService] = useState("");
  const [time, setTime] = useState("");
  const [summary, setSummary] = useState<{ text: string; simulated: boolean } | null>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Date et heure du restaurant lues dans le navigateur, jamais figées au build (page statique) :
  // côté serveur, pas de bornes ; côté client, "AAAA-MM-JJ HH:MM" relu à chaque rendu.
  const clock = useSyncExternalStore(
    noSubscription,
    () => {
      const n = nowInZone(rules.timeZone);
      return `${n.date} ${n.time}`;
    },
    () => "",
  );
  const bounds = clock
    ? { min: clock.slice(0, 10), max: addDays(clock.slice(0, 10), rules.maxDaysAhead), today: clock.slice(0, 10), now: clock.slice(11) }
    : null;

  // Jeton anti-robots signé par le serveur, délivré à l'affichage du formulaire.
  const formToken = useRef("");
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

  const available = date ? servicesOn(rules, date) : [];
  const selected = available.find((s) => s.id === service);
  const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const slots = (selected?.slots ?? []).filter(
    (t) => !bounds || date !== bounds.today || minutes(t) - minutes(bounds.now) >= rules.minLeadMinutes,
  );

  function onDateChange(value: string) {
    setDate(value);
    const open = value ? servicesOn(rules, value) : [];
    // Un seul service ce jour-là : il est présélectionné.
    setService(open.length === 1 ? open[0].id : open.some((s) => s.id === service) ? service : "");
    setTime("");
    setErrors((e) => ({ ...e, date: value && open.length === 0 ? labels.dateErrors.closed : undefined, service: undefined, time: undefined }));
  }

  function focusField(name: string) {
    document.getElementById(`resa-${name}`)?.focus();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("formToken", formToken.current);
    const parsed = reservationSchema.safeParse(reservationInputFromFormData(fd));
    const fieldErrors = parsed.success ? {} : fieldErrorsFromZod(parsed.error);
    setErrors(fieldErrors);
    if (!parsed.success) {
      focusField(Object.keys(fieldErrors)[0]);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`${SITE_BASE}/api/reservation`, { method: "POST", body: fd });
      const data: unknown = await res.json().catch(() => null);
      const body = data && typeof data === "object" ? (data as { code?: unknown; errors?: unknown; simulated?: unknown }) : {};
      if (res.ok) {
        const v = parsed.data;
        setSummary({
          text: fillTemplate(form.success.summary, {
            guests: `${v.guests} ${v.guests > 1 ? f.guests.unitMany : f.guests.unitOne}`,
            date: formatIsoDate(v.date, locale),
            time: formatTime(v.time, country),
          }),
          simulated: body.simulated === true,
        });
        setStatus("success");
      } else {
        // Jeton expiré ou absent : on en redemande un pour le prochain envoi.
        if (body.code === "token") void refreshToken();
        // Erreurs par champ renvoyées par le serveur (qui fait foi) : affichées comme celles du client.
        if (body.errors && typeof body.errors === "object" && Object.keys(body.errors).length > 0) {
          const serverErrors = body.errors as ReservationErrors;
          setErrors(serverErrors);
          setStatus("idle");
          requestAnimationFrame(() => focusField(Object.keys(serverErrors)[0]));
          return;
        }
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const err = (name: ReservationField) =>
    errors[name] ? (
      <p id={`resa-${name}-error`} className="mt-1.5 flex items-start gap-2 text-sm font-semibold text-danger">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {errors[name]}
      </p>
    ) : null;
  const describedBy = (name: ReservationField, extra?: string) =>
    [extra, errors[name] ? `resa-${name}-error` : undefined].filter(Boolean).join(" ") || undefined;
  const req = <span aria-hidden="true"> *</span>;

  if (status === "success" && summary) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-(--radius-card) border-2 border-brand-600 bg-accent-soft p-6 outline-none">
        <p className="flex items-center gap-3 text-h3 font-display text-brand">
          <CircleCheck aria-hidden="true" className="size-7 text-brand-600" />
          {form.success.title}
        </p>
        <p className="mt-3 font-semibold text-brand">{summary.text}</p>
        <p className="mt-2">{form.success.text}</p>
        {summary.simulated ? <p className="mt-4 text-sm font-semibold text-brand">{form.simulated}</p> : null}
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={headingId} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("date")} className="font-semibold">
            {f.date.label}
            {req}
          </label>
          <input
            id={fieldId("date")}
            name="date"
            type="date"
            required
            value={date}
            min={bounds?.min}
            max={bounds?.max}
            onChange={(e) => onDateChange(e.target.value)}
            className={inputClass}
            aria-invalid={!!errors.date}
            aria-describedby={describedBy("date")}
          />
          {err("date")}
        </div>

        <div>
          <label htmlFor={fieldId("guests")} className="font-semibold">
            {f.guests.label}
            {req}
          </label>
          <select id={fieldId("guests")} name="guests" required defaultValue="" className={inputClass} aria-invalid={!!errors.guests} aria-describedby={describedBy("guests", "resa-guests-help")}>
            <option value="" disabled>
              {f.guests.placeholder}
            </option>
            {Array.from({ length: rules.maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n > 1 ? f.guests.unitMany : f.guests.unitOne}
              </option>
            ))}
          </select>
          <p id="resa-guests-help" className="mt-1 text-sm">
            <Link href={form.largeGroupHref} className="text-brand-600 underline underline-offset-2">
              {form.largeGroup}
            </Link>
          </p>
          {err("guests")}
        </div>
      </div>

      <fieldset aria-describedby={describedBy("service")}>
        <legend className="font-semibold">
          {f.service.label}
          {req}
        </legend>
        {available.length > 0 ? (
          <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:gap-6">
            {available.map((s, i) => (
              <label key={s.id} className="flex min-h-11 items-center gap-2">
                <input
                  type="radio"
                  id={i === 0 ? fieldId("service") : undefined}
                  name="service"
                  value={s.id}
                  checked={service === s.id}
                  onChange={() => {
                    setService(s.id);
                    setTime("");
                  }}
                  className="size-5 accent-accent"
                />
                {s.label} ({formatTime(s.opens, country)} – {formatTime(s.closes, country)})
              </label>
            ))}
          </div>
        ) : (
          <p id={fieldId("service")} tabIndex={-1} className="mt-1 text-muted outline-none">
            {form.chooseDateFirst}
          </p>
        )}
        {err("service")}
      </fieldset>

      <div>
        <label htmlFor={fieldId("time")} className="font-semibold">
          {f.time.label}
          {req}
        </label>
        <select
          id={fieldId("time")}
          name="time"
          required
          value={time}
          onChange={(e) => setTime(e.target.value)}
          disabled={!selected}
          className={`${inputClass} disabled:opacity-60`}
          aria-invalid={!!errors.time}
          aria-describedby={describedBy("time")}
        >
          <option value="" disabled>
            {selected ? f.time.placeholder : form.chooseDateFirst}
          </option>
          {slots.map((t) => (
            <option key={t} value={t}>
              {formatTime(t, country)}
            </option>
          ))}
        </select>
        {err("time")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={fieldId("name")} className="font-semibold">
            {f.name.label}
            {req}
          </label>
          <input id={fieldId("name")} name="name" type="text" autoComplete="name" placeholder={f.name.placeholder} className={inputClass} aria-invalid={!!errors.name} aria-describedby={describedBy("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={fieldId("phone")} className="font-semibold">
            {f.phone.label}
            {req}
          </label>
          <input id={fieldId("phone")} name="phone" type="tel" autoComplete="tel" placeholder={f.phone.placeholder} className={inputClass} aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor={fieldId("email")} className="font-semibold">
            {f.email.label}
            {req}
          </label>
          <input id={fieldId("email")} name="email" type="email" autoComplete="email" placeholder={f.email.placeholder} className={inputClass} aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
          {err("email")}
        </div>
      </div>

      <div>
        <label htmlFor={fieldId("occasion")} className="font-semibold">
          {f.occasion.label}
        </label>
        <select id={fieldId("occasion")} name="occasion" defaultValue="" className={inputClass} aria-invalid={!!errors.occasion} aria-describedby={describedBy("occasion")}>
          <option value="">{f.occasion.placeholder}</option>
          {f.occasion.options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {err("occasion")}
      </div>

      <div>
        <label htmlFor={fieldId("notes")} className="font-semibold">
          {f.notes.label}
        </label>
        <textarea
          id={fieldId("notes")}
          name="notes"
          rows={4}
          maxLength={MAX_NOTES}
          placeholder={f.notes.placeholder}
          className={inputClass}
          aria-invalid={!!errors.notes}
          aria-describedby={describedBy("notes", "resa-notes-help")}
        />
        <p id="resa-notes-help" className="mt-1 text-sm text-muted">
          {f.notes.help}
        </p>
        {err("notes")}
      </div>

      {/* Honeypot : masqué visuellement et pour les technologies d'assistance. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          {labels.honeypotLabel}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex items-start gap-3">
          <input id={fieldId("consent")} name="consent" type="checkbox" className="mt-1 size-5 shrink-0 accent-accent" aria-invalid={!!errors.consent} aria-describedby={describedBy("consent")} />
          <span>
            {f.consent.label}{" "}
            <Link href={f.consent.linkHref} className="text-brand-600 underline underline-offset-2">
              {f.consent.linkLabel}
            </Link>
            {req}
          </span>
        </label>
        {err("consent")}
      </div>

      <p className="text-sm text-muted">
        <span aria-hidden="true">* </span>
        {labels.requiredMark}
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-type inline-flex min-h-12 w-full items-center justify-center rounded-(--radius-control) bg-accent px-6 py-3 text-white transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) hover:bg-accent-hover active:scale-[0.98] disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? form.sending : form.submit}
      </button>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status === "error" ? (
          <p className="flex items-start gap-2 font-semibold text-danger">
            <CircleAlert aria-hidden="true" className="mt-1 size-5 shrink-0" />
            {form.error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
