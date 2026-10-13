"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, LoaderCircle } from "lucide-react";
import { cn } from "@/core/lib/utils";
import { contactCountries, contactErrors, contactInput, contactSchema, MIN_FILL_MS, type ContactField } from "@/sites/agence/lib/contact";
import type { contactPage } from "@/sites/agence/content";

type Labels = (typeof contactPage)["form"];
type Props = { labels: Labels; demos: { slug: string; label: string }[]; privacyHref: string; email: string };
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; simulated: boolean } | { kind: "error"; message: string };

const noSubscribe = () => () => {};
/** Démo choisie depuis une fiche (?exemple=<slug>) : lue côté navigateur seulement, la page reste statique. */
const useRequestedDemo = () =>
  useSyncExternalStore(noSubscribe, () => new URLSearchParams(window.location.search).get("exemple") ?? "", () => "");

/** Jeton anti-robots (horodatage signé par le serveur) ; null si le serveur ne peut pas en délivrer. */
async function requestToken(): Promise<string | null> {
  try {
    const res = await fetch("/api/form-token", { cache: "no-store" });
    return res.ok ? (((await res.json()) as { token?: string }).token ?? null) : null;
  } catch {
    return null;
  }
}

const field = "mt-2 block w-full min-h-12 rounded-xl border border-muted bg-surface px-4 text-base text-ink transition-colors duration-(--dur-fast) focus:border-accent focus:outline-2 focus:outline-offset-1 focus:outline-accent aria-[invalid=true]:border-danger";

export function ContactForm({ labels, demos, privacyHref, email }: Props) {
  const schema = contactSchema(demos.map((d) => d.slug));
  const requested = useRequestedDemo();
  const preset = demos.some((d) => d.slug === requested) ? requested : "";
  const [errors, setErrors] = useState<ContactField[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const token = useRef<string | null>(null);
  const summary = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLParagraphElement>(null);

  // Jeton demandé dès l'affichage du formulaire (le délai minimal court à partir de là).
  useEffect(() => {
    let cancelled = false;
    requestToken().then((t) => {
      if (!cancelled && t) token.current = t;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (status.kind === "sent") done.current?.focus();
  }, [status.kind]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const parsed = schema.safeParse(contactInput(fd));
    if (!parsed.success) {
      setErrors(contactErrors(parsed.error.issues));
      setStatus({ kind: "idle" });
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setErrors([]);
    setStatus({ kind: "sending" });
    // Jeton absent (demande initiale échouée ou pas encore revenue) : on le redemande au lieu d'échouer pour de bon.
    const t = token.current ?? (await requestToken());
    if (!t) {
      setStatus({ kind: "error", message: labels.errors.unavailable });
      return;
    }
    token.current = t;
    // Jeton tout juste délivré : attendre la fin du délai minimal plutôt que de faire refuser l'envoi (marge pour l'écart d'horloge).
    const wait = MIN_FILL_MS + 500 - (Date.now() - Number(t.split(".")[0]));
    if (wait > 0) await new Promise((resolve) => setTimeout(resolve, Math.min(wait, MIN_FILL_MS + 500)));
    fd.set("token", t);
    try {
      const res = await fetch("/api/contact", { method: "POST", body: fd });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; simulated?: boolean; errors?: ContactField[]; code?: keyof Labels["errors"] };
      if (res.ok && data.ok) return setStatus({ kind: "sent", simulated: Boolean(data.simulated) });
      if (data.errors?.length) {
        setErrors(data.errors);
        setStatus({ kind: "idle" });
        requestAnimationFrame(() => summary.current?.focus());
        return;
      }
      setStatus({ kind: "error", message: labels.errors[data.code ?? "generic"] ?? labels.errors.generic });
    } catch {
      setStatus({ kind: "error", message: labels.errors.generic });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="rounded-[1.75rem] bg-surface p-8 ring-1 ring-line" role="status">
        <CheckCircle2 aria-hidden="true" className="size-8 text-success" />
        <p ref={done} tabIndex={-1} className="mt-4 text-2xl font-bold tracking-tight">
          {labels.success}
        </p>
        {status.simulated ? <p className="mt-3 text-muted">{labels.simulated}</p> : null}
      </div>
    );
  }

  const invalid = (f: ContactField) => errors.includes(f);
  const describedBy = (f: ContactField, hint?: string) => [hint, invalid(f) ? `erreur-${f}` : null].filter(Boolean).join(" ") || undefined;
  const errorText = (f: ContactField) =>
    invalid(f) ? (
      <p id={`erreur-${f}`} className="mt-2 flex items-start gap-2 text-sm font-medium text-danger">
        <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {labels.errors[f]}
      </p>
    ) : null;
  const req = <span className="font-normal text-muted"> ({labels.required})</span>;

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-[1.75rem] bg-surface p-6 ring-1 ring-line sm:p-8">
      <noscript>
        <p className="mb-6 rounded-xl bg-alt p-4">
          {labels.noscript} <a href={`mailto:${email}`} className="font-semibold underline">{email}</a>.
        </p>
      </noscript>

      {errors.length ? (
        <div ref={summary} tabIndex={-1} role="alert" className="mb-6 rounded-xl border border-danger p-4 text-danger">
          <p className="font-semibold">{labels.errorSummary}</p>
          <ul className="mt-2 list-disc pl-5">
            {errors.map((f) => (
              <li key={f}>
                <a href={`#champ-${f}`} className="underline">
                  {labels.errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="champ-name" className="font-semibold">
            {labels.name}
            {req}
          </label>
          <input id="champ-name" name="name" autoComplete="name" required maxLength={100} aria-invalid={invalid("name")} aria-describedby={describedBy("name")} className={field} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="champ-email" className="font-semibold">
            {labels.email}
            {req}
          </label>
          <input id="champ-email" name="email" type="email" autoComplete="email" required maxLength={200} aria-invalid={invalid("email")} aria-describedby={describedBy("email")} className={field} />
          {errorText("email")}
        </div>
        <div>
          <label htmlFor="champ-phone" className="font-semibold">
            {labels.phone}
          </label>
          <input id="champ-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} aria-invalid={invalid("phone")} aria-describedby={describedBy("phone")} className={field} />
          {errorText("phone")}
        </div>
        <div>
          <label htmlFor="champ-business" className="font-semibold">
            {labels.business}
          </label>
          <input id="champ-business" name="business" autoComplete="organization" maxLength={100} aria-invalid={invalid("business")} aria-describedby={describedBy("business")} className={field} />
          {errorText("business")}
        </div>
        <div>
          <label htmlFor="champ-country" className="font-semibold">
            {labels.country}
            {req}
          </label>
          <select id="champ-country" name="country" required defaultValue="FR" aria-invalid={invalid("country")} aria-describedby={describedBy("country")} className={field}>
            {contactCountries.map((c) => (
              <option key={c} value={c}>
                {labels.countries[c]}
              </option>
            ))}
          </select>
          {errorText("country")}
        </div>
        <div>
          <label htmlFor="champ-demo" className="font-semibold">
            {labels.demo}
          </label>
          {/* `key` : la valeur venue de l'adresse n'est connue qu'après l'hydratation. */}
          <select key={preset} id="champ-demo" name="demo" defaultValue={preset} aria-invalid={invalid("demo")} aria-describedby={describedBy("demo")} className={field}>
            <option value="">{labels.demoNone}</option>
            {demos.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.label}
              </option>
            ))}
          </select>
          {errorText("demo")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="champ-message" className="font-semibold">
            {labels.message}
            {req}
          </label>
          <p id="aide-message" className="mt-1 text-sm text-muted">
            {labels.messageHint}
          </p>
          <textarea
            id="champ-message"
            name="message"
            required
            rows={6}
            minLength={20}
            maxLength={2000}
            aria-invalid={invalid("message")}
            aria-describedby={describedBy("message", "aide-message")}
            className={cn(field, "py-3")}
          />
          {errorText("message")}
        </div>
      </div>

      {/* Piège à robots : invisible et hors du parcours clavier. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="champ-website">{labels.honeypot}</label>
        <input id="champ-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6">
        <div className="flex items-start gap-3">
          <input id="champ-consent" name="consent" type="checkbox" required aria-invalid={invalid("consent")} aria-describedby={describedBy("consent")} className="mt-1 size-5 shrink-0 accent-(--accent)" />
          <label htmlFor="champ-consent">
            {labels.consent}{" "}
            <a href={privacyHref} className="font-semibold text-accent underline underline-offset-4">
              {labels.privacyLink}
            </a>
          </label>
        </div>
        {errorText("consent")}
      </div>

      {status.kind === "error" ? (
        <p role="alert" className="mt-6 flex items-start gap-2 rounded-xl bg-alt p-4 font-medium text-danger">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          {status.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-8 font-semibold text-white transition-colors duration-(--dur-fast) hover:bg-accent-hover disabled:opacity-70 sm:w-auto"
      >
        {status.kind === "sending" ? <LoaderCircle aria-hidden="true" className="size-5 motion-safe:animate-spin" /> : null}
        {status.kind === "sending" ? labels.sending : labels.submit}
      </button>
    </form>
  );
}
