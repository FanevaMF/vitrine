import { openingLines } from "@/lib/booking";
import { formatTime } from "@/lib/format";
import { booking, hoursLabels, settings } from "@/site.config";

/** Horaires affichés (en-tête, pied de page, pages), calculés depuis `booking` : une seule source de vérité. */
export function openingHours(): Array<{ days: string; hours: string }> {
  return openingLines(booking, hoursLabels, (t) => formatTime(t, settings.country));
}
