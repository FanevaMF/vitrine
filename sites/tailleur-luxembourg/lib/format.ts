/**
 * Formatage dépendant du pays (FR / CH / BE / LU) : prix, téléphone, adresse, code postal.
 * Aucun contenu métier ici : seulement des conventions typographiques et réglementaires.
 */

export type Country = "FR" | "CH" | "BE" | "LU";
export type Currency = "EUR" | "CHF";
export type TaxMode = "none" | "incl" | "excl";

// ─── Prix ────────────────────────────────────────────────────────────────

export type FormatPriceOptions = {
  /** Balise Intl de la langue affichée (« fr-CH », « de-CH »…), utilisée pour les devises autres que le CHF. */
  locale: string;
  currency: Currency;
  /** "incl" / "excl" ajoutent la mention de TVA, dans la langue de la page (ex. « TVA incl. », « inkl. MWST »). */
  tax?: TaxMode;
  taxLabels?: { incl: string; excl: string };
};

/**
 * CHF : « CHF 1'200.– » (montant entier) ou « CHF 1'234.50 », dans toutes les langues (usage suisse).
 * EUR : selon la langue (« 120 € »).
 */
export function formatPrice(amount: number, opts: FormatPriceOptions): string {
  const { locale, currency, tax = "none", taxLabels } = opts;
  let base: string;
  if (currency === "CHF") {
    base = Number.isInteger(amount)
      ? `CHF ${new Intl.NumberFormat("de-CH", { maximumFractionDigits: 0 }).format(amount)}.–`
      : `CHF ${new Intl.NumberFormat("de-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount)}`;
  } else {
    base = new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(amount);
  }
  return tax !== "none" && taxLabels ? `${base} ${taxLabels[tax]}` : base;
}

// ─── Téléphone ───────────────────────────────────────────────────────────

const DIAL: Record<Country, { code: string; national: number[] }> = {
  FR: { code: "33", national: [9] },
  CH: { code: "41", national: [9] },
  BE: { code: "32", national: [8, 9] },
  /** Luxembourg : pas de préfixe national « 0 » ; fixes de 4 à 8 chiffres, mobiles de 9 (à vérifier, C5). */
  LU: { code: "352", national: [4, 5, 6, 7, 8, 9] },
};

function digitsOnly(raw: string): string {
  return raw.replace(/[^\d+]/g, "");
}

/** Normalise vers E.164 ("+33465712345"), ou null si le numéro est invalide pour le pays. */
export function toE164(raw: string, country: Country): string | null {
  const { code, national } = DIAL[country];
  let v = digitsOnly(raw);
  if (v.startsWith("00")) v = `+${v.slice(2)}`;
  let nationalPart: string;
  if (country === "LU" && /^[1-9]\d+$/.test(v)) {
    nationalPart = v;
  } else if (v.startsWith(`+${code}`)) {
    nationalPart = v.slice(code.length + 1).replace(/^0/, "");
  } else if (v.startsWith("0") && !v.startsWith("+")) {
    nationalPart = v.slice(1);
  } else {
    return null;
  }
  if (!/^\d+$/.test(nationalPart) || !national.includes(nationalPart.length)) return null;
  return `+${code}${nationalPart}`;
}

export function isValidPhone(raw: string, country: Country): boolean {
  return toE164(raw, country) !== null;
}

/** Lien tel: à partir d'un numéro affiché. */
export function telHref(raw: string, country: Country): string | null {
  const e164 = toE164(raw, country);
  return e164 ? `tel:${e164}` : null;
}

function group(digits: string, sizes: number[]): string {
  const out: string[] = [];
  let i = 0;
  for (const size of sizes) {
    out.push(digits.slice(i, i + size));
    i += size;
  }
  return out.join(" ");
}

/** FR "04 65 71 23 45" · CH "022 555 01 23" · BE "02 555 01 23" ou "0470 12 34 56" · LU "+352 621 123 456" ou "+352 22 12 34". */
export function formatPhone(raw: string, country: Country): string {
  const e164 = toE164(raw, country);
  if (!e164) return raw;
  if (country === "LU") {
    const n = e164.slice(4);
    return `+352 ${n.length === 9 ? group(n, [3, 3, 3]) : group(n, n.length % 2 ? [3, ...Array((n.length - 3) / 2).fill(2)] : Array(n.length / 2).fill(2))}`;
  }
  const local = `0${e164.slice(DIAL[country].code.length + 1)}`;
  if (country === "FR") return group(local, [2, 2, 2, 2, 2]);
  if (country === "CH") return group(local, [3, 3, 2, 2]);
  return local.length === 10 ? group(local, [4, 2, 2, 2]) : group(local, [2, 3, 2, 2]);
}

// ─── Adresse et code postal ──────────────────────────────────────────────

export type Address = { street: string; postalCode: string; city: string; region?: string };

const POSTAL_CODE: Record<Country, RegExp> = {
  FR: /^\d{5}$/,
  CH: /^\d{4}$/,
  BE: /^\d{4}$/,
  LU: /^(L-?)?\d{4}$/i,
};

export function postalCodeRegex(country: Country): RegExp {
  return POSTAL_CODE[country];
}

export function isValidPostalCode(value: string, country: Country): boolean {
  return POSTAL_CODE[country].test(value.trim());
}

/** Lignes d'adresse selon la convention du pays. */
export function formatAddressLines(a: Address, country: Country): string[] {
  const city = country === "CH" && a.region ? `${a.postalCode} ${a.city} ${a.region}` : `${a.postalCode} ${a.city}`;
  return [a.street, city];
}

export function formatAddress(a: Address, country: Country): string {
  return formatAddressLines(a, country).join(", ");
}

// ─── Dates et heures ─────────────────────────────────────────────────────

export function formatDate(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(date);
}

/** "AAAA-MM-JJ" -> "mercredi 14 octobre 2026" (date calendaire, sans décalage de fuseau). */
export function formatIsoDate(iso: string, locale: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

/** "19:30" -> FR « 19 h 30 », « 12 h » · CH / BE « 19h30 », « 12h ». Espaces insécables : jamais coupé en fin de ligne. */
export function formatTime(time: string, country: Country): string {
  const [h, m] = time.split(":");
  const hour = String(Number(h));
  const sep = country === "FR" ? " h " : "h";
  return m === "00" ? `${hour}${sep.trimEnd()}` : `${hour}${sep}${m}`;
}
