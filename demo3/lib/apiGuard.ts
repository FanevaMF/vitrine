// Module serveur uniquement : protections communes des routes de formulaire (réservation, devis…).

/** Limite de débit simple en mémoire (par instance) : à remplacer par un store partagé en production. */
export function createRateLimiter({ windowMs, max, maxTrackedIps = 5000 }: { windowMs: number; max: number; maxTrackedIps?: number }) {
  const hits = new Map<string, number[]>();
  return function rateLimited(ip: string): boolean {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    // Supprimer puis réinsérer garde la Map triée du moins récent au plus récent (éviction LRU).
    hits.delete(ip);
    hits.set(ip, recent);
    // On n'évince que les entrées les plus anciennes : les compteurs des autres visiteurs sont conservés.
    while (hits.size > maxTrackedIps) {
      const oldest = hits.keys().next().value;
      if (oldest === undefined) break;
      hits.delete(oldest);
    }
    return recent.length > max;
  };
}

/**
 * IP du client fournie par la plateforme. On privilégie x-real-ip (posé par Vercel et la plupart des
 * proxys inverses), puis la dernière entrée de X-Forwarded-For, ajoutée par le proxy le plus proche :
 * la première entrée est fournie par le client et peut être falsifiée.
 */
export function clientIp(request: Request): string {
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

export type FormDataResult = { ok: true; data: FormData } | { ok: false; status: 400 | 413 };

/** FormData du corps, avec plafond de taille réel (annoncé et lu). */
export async function readFormData(request: Request, maxBytes: number): Promise<FormDataResult> {
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > maxBytes) return { ok: false, status: 413 };
  try {
    const body = await readLimitedBody(request, maxBytes);
    if (!body) return { ok: false, status: 413 };
    const contentType = request.headers.get("content-type") ?? "";
    return { ok: true, data: await new Response(body, { headers: { "content-type": contentType } }).formData() };
  } catch {
    return { ok: false, status: 400 };
  }
}

/** Valeur texte d'un champ FormData ("" si absent ou fichier). */
export function formString(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v : "";
}
