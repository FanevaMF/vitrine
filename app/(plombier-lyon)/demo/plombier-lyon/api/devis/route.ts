import { NextResponse } from "next/server";
import { verifyFormToken } from "@/sites/plombier-lyon/lib/formToken";
import { MAX_PHOTO_BYTES, MIN_FILL_MS, fieldErrorsFromZod, quoteInputFromFormData, quoteSchema, validatePhoto } from "@/sites/plombier-lyon/lib/validation";

export const runtime = "nodejs";

/** Corps total plafonné : photo max + marge pour les champs texte et l'enveloppe multipart. */
const MAX_BODY_BYTES = MAX_PHOTO_BYTES + 100 * 1024;

// Limite de débit simple en mémoire (par instance) : à remplacer par un store partagé en production.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 5000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  // Supprimer puis réinsérer garde la Map triée du moins récent au plus récent (éviction LRU).
  hits.delete(ip);
  hits.set(ip, recent);
  // On n'évince que les entrées les plus anciennes : les compteurs des autres visiteurs sont conservés.
  while (hits.size > MAX_TRACKED_IPS) {
    const oldest = hits.keys().next().value;
    if (oldest === undefined) break;
    hits.delete(oldest);
  }
  return recent.length > MAX_REQUESTS;
}

/**
 * IP du client fournie par la plateforme. On privilégie x-real-ip (posé par Vercel et la plupart des
 * proxys inverses), puis la dernière entrée de X-Forwarded-For, ajoutée par le proxy le plus proche :
 * la première entrée est fournie par le client et peut être falsifiée.
 */
function clientIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",").map((s) => s.trim()).filter(Boolean);
  return forwarded?.at(-1) ?? "unknown";
}

/** Lit le corps en coupant dès que la limite est dépassée, que Content-Length soit présent ou non. */
async function readLimitedBody(request: Request, limit: number): Promise<Uint8Array<ArrayBuffer> | null> {
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body;
}

const generic = (status: number) => NextResponse.json({ ok: false }, { status });

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) return generic(429);

  // Refus immédiat si la taille annoncée dépasse déjà la limite ; la lecture plafonnée couvre le reste.
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) return generic(413);

  let fd: FormData;
  try {
    const body = await readLimitedBody(request, MAX_BODY_BYTES);
    if (!body) return generic(413);
    const contentType = request.headers.get("content-type") ?? "";
    fd = await new Response(body, { headers: { "content-type": contentType } }).formData();
  } catch {
    return generic(400);
  }

  const raw = quoteInputFromFormData(fd);

  // Honeypot rempli : on répond « succès » sans rien traiter.
  if (raw.website) return NextResponse.json({ ok: true });

  // Jeton absent, falsifié ou expiré : le client doit en redemander un et renvoyer le formulaire.
  const token = verifyFormToken(raw.formToken);
  if (!token.ok) return NextResponse.json({ ok: false, code: "token" }, { status: 400 });

  // Envoi trop rapide après l'affichage du formulaire : comportement de robot, « succès » silencieux.
  if (Date.now() - token.issuedAt < MIN_FILL_MS) return NextResponse.json({ ok: true });

  const parsed = quoteSchema.safeParse(raw);
  const photo = fd.get("photo");
  const photoError = photo instanceof File ? validatePhoto(photo) : null;
  if (!parsed.success || photoError) {
    const errors = parsed.success ? {} : fieldErrorsFromZod(parsed.error);
    return NextResponse.json({ ok: false, errors: photoError ? { ...errors, photo: photoError } : errors }, { status: 400 });
  }

  // TODO (phase 4) : envoyer l'e-mail via Resend (RESEND_API_KEY et destinataire en variables
  // d'environnement), en échappant toutes les valeurs dans le HTML. Ne rien logger de personnel.
  return NextResponse.json({ ok: true });
}
