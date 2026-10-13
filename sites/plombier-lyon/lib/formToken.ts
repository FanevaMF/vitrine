// Module serveur uniquement (node:crypto) : ne jamais l'importer depuis un composant client.
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Jeton anti-robots du formulaire de devis : horodatage signé par le serveur (HMAC).
 * Le client ne peut ni l'omettre ni le falsifier, contrairement à un horodatage qu'il fournirait lui-même.
 */

/** Durée de validité d'un jeton : au-delà, le visiteur doit renvoyer le formulaire. */
export const TOKEN_MAX_AGE_MS = 24 * 60 * 60 * 1000;

const DEV_SECRET = "dev-only-quote-form-secret";

function secret(): string | null {
  // QUOTE_FORM_SECRET : ancien nom (avant la refonte), accepté pour ne pas casser une configuration existante.
  const value = process.env.FORM_SECRET || process.env.QUOTE_FORM_SECRET;
  if (value && value.length >= 32) return value;
  // En production, un secret manquant doit bloquer l'envoi plutôt que d'utiliser un secret connu.
  return process.env.NODE_ENV === "production" ? null : DEV_SECRET;
}

function sign(payload: string, key: string): string {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

/** Crée un jeton "horodatage.signature", ou null si le secret n'est pas configuré. */
export function createFormToken(now = Date.now()): string | null {
  const key = secret();
  if (!key) return null;
  const payload = String(now);
  return `${payload}.${sign(payload, key)}`;
}

export type TokenCheck = { ok: true; issuedAt: number } | { ok: false };

/** Vérifie la signature et la fraîcheur du jeton. */
export function verifyFormToken(token: unknown, now = Date.now()): TokenCheck {
  const key = secret();
  if (!key || typeof token !== "string" || token.length > 100) return { ok: false };
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !/^\d{13}$/.test(payload)) return { ok: false };
  const expected = Buffer.from(sign(payload, key));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return { ok: false };
  const issuedAt = Number(payload);
  if (issuedAt > now || now - issuedAt > TOKEN_MAX_AGE_MS) return { ok: false };
  return { ok: true, issuedAt };
}
