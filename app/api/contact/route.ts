import { NextResponse } from "next/server";
import { clientIp, createRateLimiter, formString, readFormData } from "@/core/lib/apiGuard";
import { verifyFormToken } from "@/core/lib/formToken";
import { catalogue } from "@/sites/agence/catalogue";
import { contactErrors, contactInput, contactSchema, MIN_FILL_MS } from "@/sites/agence/lib/contact";
import { settings } from "@/sites/agence/site.config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** 5 demandes par IP et par 10 minutes ; corps plafonné (texte seul, aucune pièce jointe). */
const rateLimited = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 5 });
const MAX_BYTES = 20 * 1024;
const schema = contactSchema(catalogue.map((e) => e.slug));

const reply = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

/**
 * Formulaire de contact du site de l'offre. Le serveur fait foi : piège à robots, jeton signé, délai minimal, schéma zod.
 * Mode simulation (P11) : tout est vérifié, rien n'est envoyé ni conservé. Mode e-mail : 503 tant que Resend n'est pas branché.
 */
export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) return reply({ ok: false, code: "rateLimited" }, 429);
  const body = await readFormData(request, MAX_BYTES);
  if (!body.ok) return reply({ ok: false, code: "generic" }, body.status);
  const fd = body.data;

  // Piège rempli : un robot. On répond comme un succès pour ne rien lui apprendre, sans rien traiter.
  if (formString(fd, "website")) return reply({ ok: true, simulated: settings.formMode === "simulation" });

  const token = verifyFormToken(formString(fd, "token"));
  if (!token.ok) return reply({ ok: false, code: "generic" }, 400);
  if (Date.now() - token.issuedAt < MIN_FILL_MS) return reply({ ok: false, code: "tooFast" }, 429);

  const parsed = schema.safeParse(contactInput(fd));
  if (!parsed.success) return reply({ ok: false, errors: contactErrors(parsed.error.issues) }, 422);

  if (settings.formMode === "simulation") return reply({ ok: true, simulated: true });
  // Envoi réel à brancher (Resend, V11) : jamais de « message envoyé » sans envoi.
  return reply({ ok: false, code: "unavailable" }, 503);
}
