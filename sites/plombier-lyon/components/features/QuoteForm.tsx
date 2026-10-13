"use client";

import { SITE_BASE } from "@/sites/plombier-lyon/base";

import Link from "next/link";
import { CircleAlert, CircleCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { fieldErrorsFromZod, quoteInputFromFormData, quoteSchema, validatePhoto, type QuoteFieldErrors } from "@/sites/plombier-lyon/lib/validation";
import type { pages, uiLabels } from "@/sites/plombier-lyon/site.config";

type FormConfig = (typeof pages)["contact"]["form"];
type FormLabels = (typeof uiLabels)["form"];

type Props = {
  form: FormConfig;
  labels: FormLabels;
  /** Codes postaux desservis, pour l'avertissement « hors zone ». */
  servedPostalCodes: ReadonlyArray<string>;
  /** Titre de section (h2) géré par la page : id du titre pour aria-labelledby. */
  headingId: string;
};

type Status = "idle" | "sending" | "success" | "error";

const inputClass = "mt-1.5 block min-h-12 w-full rounded-(--radius-control) border-2 border-muted bg-surface px-4 py-2.5 text-ink transition-colors duration-(--dur-fast) placeholder:text-muted focus-visible:border-accent aria-[invalid=true]:border-danger";

export function QuoteForm({ form, labels, servedPostalCodes, headingId }: Props) {
  const f = form.fields;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<QuoteFieldErrors>({});
  const [outOfArea, setOutOfArea] = useState(false);
  // Jeton anti-robots signé par le serveur, délivré à l'affichage du formulaire.
  const formToken = useRef<string>("");
  async function refreshToken() {
    try {
      const res = await fetch(`${SITE_BASE}/api/devis/token`, { cache: "no-store" });
      const data: unknown = res.ok ? await res.json() : null;
      formToken.current = data && typeof data === "object" && "token" in data && typeof data.token === "string" ? data.token : "";
    } catch {
      formToken.current = "";
    }
  }
  useEffect(() => {
    void refreshToken();
  }, []);
  const statusRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("formToken", formToken.current);
    const parsed = quoteSchema.safeParse(quoteInputFromFormData(fd));
    const photo = fd.get("photo");
    const photoError = photo instanceof File ? validatePhoto(photo) : null;
    const fieldErrors: QuoteFieldErrors = parsed.success ? {} : fieldErrorsFromZod(parsed.error);
    if (photoError) fieldErrors.photo = photoError;
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      document.getElementById(`quote-${Object.keys(fieldErrors)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`${SITE_BASE}/api/devis`, { method: "POST", body: fd });
      if (res.ok) {
        setStatus("success");
      } else {
        const data: unknown = await res.json().catch(() => null);
        const body = data && typeof data === "object" ? (data as { code?: unknown; errors?: unknown }) : {};
        // Jeton expiré ou absent : on en redemande un pour le prochain envoi.
        if (body.code === "token") void refreshToken();
        // Erreurs par champ renvoyées par le serveur (qui fait foi) : on les affiche comme celles du client.
        if (body.errors && typeof body.errors === "object" && Object.keys(body.errors).length > 0) {
          const serverErrors = body.errors as QuoteFieldErrors;
          setErrors(serverErrors);
          setStatus("idle");
          requestAnimationFrame(() => document.getElementById(`quote-${Object.keys(serverErrors)[0]}`)?.focus());
          return;
        }
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  function onPostalCodeBlur(value: string) {
    const v = value.trim();
    setOutOfArea(v.length > 0 && !servedPostalCodes.includes(v) && !errors.postalCode);
  }

  const err = (name: keyof QuoteFieldErrors) =>
    errors[name] ? (
      <p id={`quote-${name}-error`} className="mt-1.5 flex items-start gap-2 text-sm font-semibold text-danger">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {errors[name]}
      </p>
    ) : null;
  const describedBy = (name: keyof QuoteFieldErrors) => (errors[name] ? `quote-${name}-error` : undefined);
  const req = <span aria-hidden="true"> *</span>;

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-(--radius-card) border-2 border-brand-600 bg-accent-soft p-6 outline-none">
        <p className="flex items-center gap-3 text-h3 font-bold text-brand">
          <CircleCheck aria-hidden="true" className="size-7 text-brand-600" />
          {form.success.title}
        </p>
        <p className="mt-2">{form.success.text}</p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={headingId}
      className="space-y-5"
    >
      <div>
        <label htmlFor="quote-workType" className="font-semibold">
          {f.workType.label}
          {req}
        </label>
        <select id="quote-workType" name="workType" required defaultValue="" className={inputClass} aria-invalid={!!errors.workType} aria-describedby={describedBy("workType")}>
          <option value="" disabled>
            {f.workType.placeholder}
          </option>
          {f.workType.options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {err("workType")}
      </div>

      <fieldset>
        <legend className="font-semibold">
          {f.urgency.label}
          {req}
        </legend>
        <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:gap-6">
          {f.urgency.options.map((o, i) => (
            <label key={o.value} className="flex min-h-11 items-center gap-2">
              <input type="radio" id={i === 0 ? "quote-urgency" : undefined} name="urgency" value={o.value} className="size-5 accent-accent" />
              {o.label}
            </label>
          ))}
        </div>
        {err("urgency")}
      </fieldset>

      <div>
        <label htmlFor="quote-description" className="font-semibold">
          {f.description.label}
          {req}
        </label>
        <textarea id="quote-description" name="description" rows={5} maxLength={2000} placeholder={f.description.placeholder} className={inputClass} aria-invalid={!!errors.description} aria-describedby={describedBy("description")} />
        {err("description")}
      </div>

      <div>
        <label htmlFor="quote-photo" className="font-semibold">
          {f.photo.label}
        </label>
        <input id="quote-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" className={inputClass} aria-describedby={`quote-photo-help${errors.photo ? " quote-photo-error" : ""}`} />
        <p id="quote-photo-help" className="mt-1 text-sm text-muted">
          {f.photo.help}
        </p>
        {err("photo")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="font-semibold">
            {f.name.label}
            {req}
          </label>
          <input id="quote-name" name="name" type="text" autoComplete="name" placeholder={f.name.placeholder} className={inputClass} aria-invalid={!!errors.name} aria-describedby={describedBy("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="quote-postalCode" className="font-semibold">
            {f.postalCode.label}
            {req}
          </label>
          <input id="quote-postalCode" name="postalCode" type="text" inputMode="numeric" autoComplete="postal-code" placeholder={f.postalCode.placeholder} onBlur={(e) => onPostalCodeBlur(e.target.value)} className={inputClass} aria-invalid={!!errors.postalCode} aria-describedby={describedBy("postalCode")} />
          {err("postalCode")}
          {outOfArea ? <p className="mt-1.5 text-sm text-muted">{form.outOfArea}</p> : null}
        </div>
        <div>
          <label htmlFor="quote-phone" className="font-semibold">
            {f.phone.label}
            {req}
          </label>
          <input id="quote-phone" name="phone" type="tel" autoComplete="tel" placeholder={f.phone.placeholder} className={inputClass} aria-invalid={!!errors.phone} aria-describedby={describedBy("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="quote-email" className="font-semibold">
            {f.email.label}
          </label>
          <input id="quote-email" name="email" type="email" autoComplete="email" placeholder={f.email.placeholder} className={inputClass} aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
          {err("email")}
        </div>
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
          <input id="quote-consent" name="consent" type="checkbox" className="mt-1 size-5 shrink-0 accent-accent" aria-invalid={!!errors.consent} aria-describedby={describedBy("consent")} />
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

      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 w-full items-center justify-center rounded-(--radius-control) bg-accent px-6 py-3 font-semibold text-white transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) hover:bg-accent-hover active:scale-[0.98] disabled:opacity-70 sm:w-auto">
        {status === "sending" ? form.sending : form.submit}
      </button>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status === "error" ? <p className="flex items-start gap-2 font-semibold text-danger">
            <CircleAlert aria-hidden="true" className="mt-1 size-5 shrink-0" />
            {form.error}
          </p> : null}
      </div>
    </form>
  );
}
