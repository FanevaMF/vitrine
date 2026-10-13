import { NextResponse } from "next/server";
import { createFormToken } from "@/core/lib/formToken";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Délivre le jeton anti-robots du formulaire de contact du site de l'offre (horodatage signé à l'affichage). */
export function GET() {
  const token = createFormToken();
  if (!token) return NextResponse.json({ ok: false }, { status: 503, headers: { "Cache-Control": "no-store" } });
  return NextResponse.json({ token }, { headers: { "Cache-Control": "no-store" } });
}
