import { openingLines } from "@/sites/tailleur-luxembourg/lib/booking";
import { formatTime } from "@/sites/tailleur-luxembourg/lib/format";
import { booking, settings } from "@/sites/tailleur-luxembourg/site.config";
import type { Content } from "@/sites/tailleur-luxembourg/i18n/content/fr";

/** Horaires (calculés depuis booking, la même source que le formulaire et le JSON-LD). */
export function Hours({ ui, className }: { ui: Content["ui"]; className?: string }) {
  const lines = openingLines(booking, { days: ui.days, ...ui.hours }, (t) => formatTime(t, settings.country));
  return (
    <dl className={className}>
      {lines.map((l) => (
        <div key={l.days} className="flex flex-wrap justify-between gap-x-6 gap-y-0.5 py-1.5">
          <dt className="font-bold">{l.days}</dt>
          <dd className="m-0 text-muted">{l.hours}</dd>
        </div>
      ))}
    </dl>
  );
}
