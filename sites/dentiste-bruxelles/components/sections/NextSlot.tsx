"use client";

import { useEffect, useState } from "react";
import { nextSlot } from "@/sites/dentiste-bruxelles/lib/booking";
import { formatTime } from "@/sites/dentiste-bruxelles/lib/format";
import { booking, settings } from "@/sites/dentiste-bruxelles/site.config";

type Props = { intl: string; fallback: string };

/**
 * Prochain créneau libre selon les RÈGLES d'ouverture (le cabinet est fictif : la carte porte la mention « exemple »).
 * Calculé dans le navigateur : la page statique ne fige pas une date périmée. Sans JS : texte de repli.
 */
export function NextSlot({ intl, fallback }: Props) {
  const [text, setText] = useState(fallback);
  useEffect(() => {
    const slot = nextSlot(booking);
    if (!slot) return;
    const [y, m, d] = slot.date.split("-").map(Number);
    const day = new Intl.DateTimeFormat(intl, { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, d)));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- valeur calculée côté navigateur seulement (heure locale du visiteur)
    setText(`${day} · ${formatTime(slot.time, settings.country)}`);
  }, [intl]);
  return <strong className="block font-display text-[1.05rem] font-semibold tracking-[-0.02em]">{text}</strong>;
}
