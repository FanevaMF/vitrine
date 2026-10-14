import { NextResponse } from "next/server";
import { createFormToken } from "@/core/lib/formToken";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Délivre le jeton anti-robots des formulaires (horodatage signé au moment de l'affichage). */
export function GET() {
  const token = createFormToken();
  if (!token) return NextResponse.json({ ok: false }, { status: 503, headers: { "Cache-Control": "no-store" } });
  return NextResponse.json({ token }, { headers: { "Cache-Control": "no-store" } });
}
