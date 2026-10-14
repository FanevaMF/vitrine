/**
 * Règles de réservation (créneaux, jours d'ouverture, congés), sans dépendance à site.config.ts :
 * fonctions pures, testables, partagées entre le formulaire (client) et l'API (serveur, qui fait foi).
 * Dates au format "AAAA-MM-JJ", heures au format "HH:MM", toujours dans le fuseau de l’atelier.
 * Repris de demo2 (T21) : services = plages d'ouverture (matin, après-midi, samedi).
 */

export type ServiceDef = {
  id: string;
  /** Heures d'ouverture et de fermeture de la plage (affichage et JSON-LD). */
  opens: string;
  closes: string;
  /** Heures d'arrivée proposées à la réservation. */
  slots: ReadonlyArray<string>;
};

export type BookingRules = {
  timeZone: string;
  services: ReadonlyArray<ServiceDef>;
  /** Services ouverts par jour : 0 = dimanche … 6 = samedi (convention JavaScript). */
  week: ReadonlyArray<{ day: number; services: ReadonlyArray<string> }>;
  /** Fermetures exceptionnelles, bornes incluses. */
  closures: ReadonlyArray<{ from: string; to: string }>;
  /** Réservation possible jusqu'à N jours à l'avance. */
  maxDaysAhead: number;
  /** Délai minimal (minutes) entre maintenant et l'heure d'arrivée. */
  minLeadMinutes: number;
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Vrai pour une date calendaire existante ("2026-02-30" est refusé). */
export function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

export function isValidTime(value: string): boolean {
  return TIME.test(value);
}

/** Jour de la semaine d'une date "AAAA-MM-JJ" (0 = dimanche). */
export function weekdayOf(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function addDays(date: string, days: number): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** Date et heure courantes dans le fuseau de l’atelier (indépendant du fuseau du serveur ou du visiteur). */
export function nowInZone(timeZone: string, now: Date = new Date()): { date: string; time: string } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
}

function minutesOf(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function closureOn(rules: BookingRules, date: string) {
  return rules.closures.find((c) => date >= c.from && date <= c.to);
}

/** Services ouverts à cette date (vide si jour de fermeture ou congés). */
export function servicesOn(rules: BookingRules, date: string): ServiceDef[] {
  if (!isValidIsoDate(date) || closureOn(rules, date)) return [];
  const ids = rules.week.find((w) => w.day === weekdayOf(date))?.services ?? [];
  return rules.services.filter((s) => ids.includes(s.id));
}

export type SlotCheck = "ok" | "invalid-date" | "past" | "too-far" | "closed" | "invalid-time" | "too-soon";

/** Vérifie qu'un créneau est réservable maintenant. */
export function checkSlot(
  rules: BookingRules,
  slot: { date: string; service: string; time: string },
  now: Date = new Date(),
): SlotCheck {
  if (!isValidIsoDate(slot.date)) return "invalid-date";
  const today = nowInZone(rules.timeZone, now);
  if (slot.date < today.date) return "past";
  if (slot.date > addDays(today.date, rules.maxDaysAhead)) return "too-far";
  const service = servicesOn(rules, slot.date).find((s) => s.id === slot.service);
  if (!service) return "closed";
  if (!isValidTime(slot.time) || !service.slots.includes(slot.time)) return "invalid-time";
  if (slot.date === today.date && minutesOf(slot.time) - minutesOf(today.time) < rules.minLeadMinutes) return "too-soon";
  return "ok";
}

/**
 * Lignes d'horaires pour l'affichage : jours consécutifs (du lundi au dimanche) ayant les mêmes services
 * regroupés, puis une ligne pour les jours de fermeture. Ex. « Mercredi – samedi : 12 h – 14 h 30 · 19 h 30 – 22 h 30 ».
 */
export function openingLines(
  rules: BookingRules,
  labels: { days: ReadonlyArray<string>; closed: string; range: string; and: string; /** false en anglais (« Monday – Friday »). */ lowercase?: boolean },
  formatTime: (time: string) => string,
): Array<{ days: string; hours: string }> {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const idsOf = (day: number) => rules.week.find((w) => w.day === day)?.services ?? [];
  const hoursOf = (ids: ReadonlyArray<string>) =>
    rules.services
      .filter((s) => ids.includes(s.id))
      .map((s) => `${formatTime(s.opens)} – ${formatTime(s.closes)}`)
      .join(" · ");

  const groups: Array<{ days: number[]; key: string }> = [];
  for (const day of order) {
    const ids = idsOf(day);
    if (ids.length === 0) continue;
    const key = [...ids].sort().join("|");
    const last = groups.at(-1);
    const previousDay = last ? last.days.at(-1) : undefined;
    const consecutive = previousDay !== undefined && order.indexOf(day) === order.indexOf(previousDay) + 1;
    if (last && last.key === key && consecutive) last.days.push(day);
    else groups.push({ days: [day], key });
  }

  const dayName = (d: number) => labels.days[d];
  const lc = (t: string) => (labels.lowercase === false ? t : t.toLowerCase());
  const lines = groups.map((g) => ({
    days: g.days.length === 1 ? dayName(g.days[0]) : `${dayName(g.days[0])}${labels.range}${lc(dayName(g.days.at(-1)!))}`,
    hours: hoursOf(idsOf(g.days[0])),
  }));

  const closed = order.filter((d) => idsOf(d).length === 0).map((d, i) => (i === 0 ? dayName(d) : lc(dayName(d))));
  if (closed.length > 0) {
    const text = closed.length === 1 ? closed[0] : `${closed.slice(0, -1).join(", ")}${labels.and}${closed.at(-1)}`;
    lines.push({ days: text, hours: labels.closed });
  }
  return lines;
}

/** Jours de la semaine (schema.org) où chaque service est ouvert : base de openingHoursSpecification. */
export function serviceDays(rules: BookingRules): Array<{ service: ServiceDef; days: number[] }> {
  return rules.services.map((service) => ({
    service,
    days: rules.week.filter((w) => w.services.includes(service.id)).map((w) => w.day),
  }));
}

/** Prochain créneau libre selon les règles (l’atelier est fictif : c'est un EXEMPLE, affiché comme tel). */
export function nextSlot(rules: BookingRules, now: Date = new Date()): { date: string; time: string } | null {
  const today = nowInZone(rules.timeZone, now).date;
  for (let i = 0; i <= rules.maxDaysAhead; i++) {
    const date = addDays(today, i);
    for (const service of servicesOn(rules, date)) {
      for (const time of service.slots) {
        if (checkSlot(rules, { date, service: service.id, time }, now) === "ok") return { date, time };
      }
    }
  }
  return null;
}
