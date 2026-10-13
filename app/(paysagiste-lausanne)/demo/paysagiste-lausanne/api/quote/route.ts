import { NextResponse } from "next/server";
import { clientIp, createRateLimiter, formString, readFormData } from "@/core/lib/apiGuard";
import { verifyFormToken } from "@/core/lib/formToken";
import { MAX_BODY_BYTES, MIN_FILL_MS, fieldErrorsFromZod, quoteInputFromFormData, quoteSchema, validatePhotos } from "@/sites/paysagiste-lausanne/lib/quote";
import { settings } from "@/sites/paysagiste-lausanne/site.config";

export const runtime = "nodejs";

const rateLimited = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 5 });
const generic = (status: number) => NextResponse.json({ ok: false }, { status });

/** Réponses indépendantes de la langue : des CODES d'erreur, que chaque page traduit. */
export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) return generic(429);

  const body = await readFormData(request, MAX_BODY_BYTES);
  if (!body.ok) return generic(body.status);
  const fd = body.data;

  // Honeypot rempli : « succès » silencieux.
  if (formString(fd, "website")) return NextResponse.json({ ok: true });

  const token = verifyFormToken(formString(fd, "formToken"));
  if (!token.ok) return NextResponse.json({ ok: false, code: "token" }, { status: 400 });

  // Envoi trop rapide après l'affichage du formulaire : comportement de robot.
  if (Date.now() - token.issuedAt < MIN_FILL_MS) return NextResponse.json({ ok: true });

  const parsed = quoteSchema.safeParse(quoteInputFromFormData(fd));
  const photoError = await validatePhotos(fd.getAll("photos").filter((f): f is File => f instanceof File));
  if (!parsed.success || photoError) {
    const errors = parsed.success ? {} : fieldErrorsFromZod(parsed.error);
    return NextResponse.json({ ok: false, errors: photoError ? { ...errors, photos: photoError } : errors }, { status: 400 });
  }

  // Démo : rien n'est transmis ni conservé, on confirme seulement que la demande est valide.
  if (settings.formMode === "simulation") return NextResponse.json({ ok: true, simulated: true });

  // TODO (envoi réel) : e-mail via Resend (RESEND_API_KEY, QUOTE_TO_EMAIL), valeurs échappées dans le HTML, en-têtes non
  // injectables, photos en pièces jointes, aucune donnée personnelle dans les logs. Tant que ce n'est pas branché : 503.
  return generic(503);
}
