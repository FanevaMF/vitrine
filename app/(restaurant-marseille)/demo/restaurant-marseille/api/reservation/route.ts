import { NextResponse } from "next/server";
import { clientIp, createRateLimiter, formString, readFormData } from "@/core/lib/apiGuard";
import { verifyFormToken } from "@/core/lib/formToken";
import { MAX_BODY_BYTES, MIN_FILL_MS, fieldErrorsFromZod, reservationInputFromFormData, reservationSchema } from "@/sites/restaurant-marseille/lib/reservation";
import { settings } from "@/sites/restaurant-marseille/site.config";

export const runtime = "nodejs";

const rateLimited = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 5 });

const generic = (status: number) => NextResponse.json({ ok: false }, { status });

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) return generic(429);

  const body = await readFormData(request, MAX_BODY_BYTES);
  if (!body.ok) return generic(body.status);
  const fd = body.data;

  // Honeypot rempli : on répond « succès » sans rien traiter.
  if (formString(fd, "website")) return NextResponse.json({ ok: true });

  // Jeton absent, falsifié ou expiré : le client doit en redemander un et renvoyer le formulaire.
  const token = verifyFormToken(formString(fd, "formToken"));
  if (!token.ok) return NextResponse.json({ ok: false, code: "token" }, { status: 400 });

  // Envoi trop rapide après l'affichage du formulaire : comportement de robot, « succès » silencieux.
  if (Date.now() - token.issuedAt < MIN_FILL_MS) return NextResponse.json({ ok: true });

  const parsed = reservationSchema.safeParse(reservationInputFromFormData(fd));
  if (!parsed.success) return NextResponse.json({ ok: false, errors: fieldErrorsFromZod(parsed.error) }, { status: 400 });

  // Démo : rien n'est transmis ni conservé, on confirme seulement que la demande est valide.
  if (settings.formMode === "simulation") return NextResponse.json({ ok: true, simulated: true });

  // TODO (envoi réel) : e-mail via Resend (RESEND_API_KEY, RESERVATION_TO_EMAIL), valeurs échappées dans le HTML,
  // en-têtes non injectables, aucune donnée personnelle dans les logs. Tant que ce n'est pas branché : 503.
  return generic(503);
}
