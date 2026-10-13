"use client";

import { SITE_BASE } from "@/sites/paysagiste-lausanne/base";

import Link from "next/link";
import { CircleAlert, CircleCheck, ImagePlus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { quoteOptions } from "@/sites/paysagiste-lausanne/site.config";
import { fieldErrorsFromZod, quoteInputFromFormData, quoteSchema, validatePhotos, type QuoteFieldErrors } from "@/sites/paysagiste-lausanne/lib/quote";
import { shrinkImage } from "@/sites/paysagiste-lausanne/lib/imageResize";
import { fillTemplate } from "@/core/lib/utils";
import type { Content } from "@/sites/paysagiste-lausanne/i18n/content/fr";
import type { Option } from "@/sites/paysagiste-lausanne/lib/quoteOptions";

type Props = {
  labels: Content["quote"]["form"];
  options: { projectTypes: Option[]; communes: Option[]; sizes: Option[]; budgets: Option[]; timings: Option[] };
  headingId: string;
  privacyHref: string;
  /** Mode simulation (démo) : la confirmation précise qu'aucune donnée n'a été transmise. */
  simulated: boolean;
};

type Status = "idle" | "sending" | "success" | "error";

const field =
  "mt-1.5 block min-h-12 w-full rounded-(--radius-soft) border-[1.5px] border-muted bg-surface px-4 py-2.5 text-ink transition-colors duration-(--dur-fast) placeholder:text-muted focus-visible:border-brand-600 aria-[invalid=true]:border-danger";

/**
 * Formulaire de devis. Validation zod identique à celle du serveur (lib/quote.ts) ; les erreurs sont des codes traduits
 * ici. Les photos sont réduites dans le navigateur avant l'envoi (limite de 4,5 Mo par requête de l'hébergeur).
 */
export function QuoteForm({ labels, options, headingId, privacyHref, simulated }: Props) {
  const f = labels.fields;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<QuoteFieldErrors>({});
  const [photos, setPhotos] = useState<File[]>([]);
  const [busyPhotos, setBusyPhotos] = useState(false);
  const formToken = useRef("");
  const statusRef = useRef<HTMLDivElement>(null);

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

  async function onPhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (picked.length === 0) return;
    setBusyPhotos(true);
    const shrunk = await Promise.all(picked.map((p) => shrinkImage(p)));
    const next = [...photos, ...shrunk];
    setPhotos(next);
    const code = await validatePhotos(next);
    setErrors((prev) => ({ ...prev, photos: code ?? undefined }));
    setBusyPhotos(false);
  }

  const focusFirst = (errs: QuoteFieldErrors) => {
    const first = Object.keys(errs)[0];
    if (first) requestAnimationFrame(() => document.getElementById(`quote-${first}`)?.focus());
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("formToken", formToken.current);
    photos.forEach((p) => fd.append("photos", p));
    const parsed = quoteSchema.safeParse(quoteInputFromFormData(fd));
    const photoCode = await validatePhotos(photos);
    const local: QuoteFieldErrors = { ...(parsed.success ? {} : fieldErrorsFromZod(parsed.error)), ...(photoCode ? { photos: photoCode } : {}) };
    setErrors(local);
    if (Object.keys(local).length > 0) return focusFirst(local);

    setStatus("sending");
    try {
      const res = await fetch(`${SITE_BASE}/api/quote`, { method: "POST", body: fd });
      if (res.ok) {
        setStatus("success");
      } else {
        const data: unknown = await res.json().catch(() => null);
        const body = data && typeof data === "object" ? (data as { code?: unknown; errors?: QuoteFieldErrors }) : {};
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

  const err = (name: keyof QuoteFieldErrors) =>
    errors[name] ? (
      <p id={`quote-${name}-error`} className="mt-1.5 flex items-start gap-2 text-sm font-semibold text-danger">
        <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {labels.errors[errors[name]!]}
      </p>
    ) : null;
  const aria = (name: keyof QuoteFieldErrors) => ({ "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `quote-${name}-error` : undefined });
  const req = <span aria-hidden="true"> *</span>;

  const select = (name: "projectType" | "commune" | "size" | "budget" | "timing", label: string, list: Option[]) => (
    <div>
      <label htmlFor={`quote-${name}`} className="font-semibold">
        {label}
        {req}
      </label>
      <select id={`quote-${name}`} name={name} required defaultValue="" className={field} {...aria(name)}>
        <option value="" disabled>
          {labels.choose}
        </option>
        {list.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {err(name)}
    </div>
  );

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-(--radius-card) border-[1.5px] border-brand bg-accent-soft p-6 outline-none">
        <p className="flex items-center gap-3 text-h3 font-display text-brand">
          <CircleCheck aria-hidden="true" className="size-7 text-brand-600" />
          {labels.success.title}
        </p>
        <p className="mt-2">{labels.success.text}</p>
        {simulated ? <p className="mt-3 text-sm text-muted">{labels.simulation}</p> : null}
      </div>
    );
  }

  const count = photos.length;
  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={headingId} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {select("projectType", f.projectType.label, options.projectTypes)}
        {select("commune", f.commune.label, options.communes)}
        {select("size", f.size.label, options.sizes)}
        {select("budget", f.budget.label, options.budgets)}
      </div>
      {select("timing", f.timing.label, options.timings)}

      <div>
        <label htmlFor="quote-description" className="font-semibold">
          {f.description.label}
          {req}
        </label>
        <textarea id="quote-description" name="description" rows={5} maxLength={2000} placeholder={f.description.placeholder} className={field} {...aria("description")} />
        {err("description")}
      </div>

      <div>
        <p id="quote-photos-label" className="font-semibold">
          {f.photos.label}
        </p>
        <label
          htmlFor="quote-photos"
          className="mt-1.5 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-(--radius-control) border-[1.5px] border-brand px-5 font-semibold text-brand transition-colors duration-(--dur-fast) focus-within:outline focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-brand-600 hover:bg-brand hover:text-white"
        >
          <ImagePlus aria-hidden="true" className="size-5" />
          {f.photos.add}
          <input id="quote-photos" type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={count >= quoteOptions.maxPhotos} onChange={onPhotos} className="sr-only" aria-describedby={`quote-photos-help${errors.photos ? " quote-photos-error" : ""}`} />
        </label>
        <p id="quote-photos-help" className="mt-1.5 text-sm text-muted">
          {f.photos.help}
        </p>
        {count > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2" aria-live="polite">
            <li className="sr-only">{count === 1 ? f.photos.selectedOne : fillTemplate(f.photos.selectedOther, { n: count })}</li>
            {photos.map((p, i) => (
              <li key={`${p.name}-${i}`} className="flex items-center gap-1 rounded-(--radius-pill) bg-alt py-1 pl-4 pr-1 text-sm">
                <span className="max-w-40 truncate">{p.name}</span>
                <button
                  type="button"
                  onClick={() => {
                    const next = photos.filter((_, j) => j !== i);
                    setPhotos(next);
                    void validatePhotos(next).then((code) => setErrors((prev) => ({ ...prev, photos: code ?? undefined })));
                  }}
                  className="inline-flex size-9 items-center justify-center rounded-(--radius-pill) hover:bg-brand hover:text-white"
                >
                  <X aria-hidden="true" className="size-4" />
                  <span className="sr-only">
                    {f.photos.remove} : {p.name}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        {busyPhotos ? <p className="mt-2 text-sm text-muted">…</p> : null}
        {err("photos")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="font-semibold">
            {f.name.label}
            {req}
          </label>
          <input id="quote-name" name="name" type="text" autoComplete="name" placeholder={f.name.placeholder} className={field} {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="quote-email" className="font-semibold">
            {f.email.label}
            {req}
          </label>
          <input id="quote-email" name="email" type="email" autoComplete="email" placeholder={f.email.placeholder} className={field} {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="quote-phone" className="font-semibold">
            {f.phone.label}
          </label>
          <input id="quote-phone" name="phone" type="tel" autoComplete="tel" placeholder={f.phone.placeholder} className={field} {...aria("phone")} />
          {err("phone")}
        </div>
      </div>

      {/* Honeypot : masqué visuellement et pour les technologies d'assistance. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          {labels.honeypot}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex items-start gap-3">
          <input id="quote-consent" name="consent" type="checkbox" className="mt-1 size-5 shrink-0 accent-brand" {...aria("consent")} />
          <span>
            {f.consent.label}{" "}
            <Link href={privacyHref} className="text-brand-600 underline underline-offset-2">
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
        disabled={status === "sending" || busyPhotos}
        className="btn-type inline-flex min-h-12 w-full items-center justify-center rounded-(--radius-control) border-[1.5px] border-brand bg-accent px-6 py-3 text-brand transition-[background-color,transform] duration-(--dur-fast) ease-(--ease-out) hover:bg-accent-hover active:scale-[0.98] disabled:opacity-70 sm:w-auto"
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
