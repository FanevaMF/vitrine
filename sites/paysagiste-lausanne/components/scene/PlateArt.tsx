import type { ServiceId } from "@/sites/paysagiste-lausanne/site.config";

/** Petit dessin de chaque prestation (vignette de la planche). Décoratif. */
export function PlateArt({ id, className }: { id: ServiceId; className?: string }) {
  const stroke = { stroke: "currentColor", strokeWidth: 2, fill: "none", strokeLinecap: "round" as const };
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100" className={className}>
      {id === "creation" ? (
        <>
          <path d="M50 95V30M50 70C30 66 22 52 20 40M50 55C68 50 76 38 78 28" {...stroke} />
          <circle cx="50" cy="24" r="9" fill="var(--accent)" stroke="currentColor" strokeWidth="2" />
        </>
      ) : null}
      {id === "maintenance" ? (
        <>
          <circle cx="50" cy="50" r="30" {...stroke} strokeDasharray="6 5" />
          <path d="M50 50V28M50 50L66 58" {...stroke} strokeWidth={3} />
        </>
      ) : null}
      {id === "drystone" ? (
        <g {...stroke} strokeWidth={1.8}>
          <rect x="8" y="62" width="26" height="14" />
          <rect x="36" y="62" width="30" height="14" />
          <rect x="68" y="62" width="24" height="14" />
          <rect x="18" y="48" width="30" height="14" />
          <rect x="50" y="48" width="28" height="14" />
          <rect x="28" y="34" width="34" height="14" />
        </g>
      ) : null}
      {id === "greenroof" ? (
        <>
          <path d="M10 72H90V90H10Z" {...stroke} />
          <path d="M10 72H90V60H10Z" fill="var(--accent)" stroke="currentColor" strokeWidth="2" />
          <path d="M24 60V50M46 60V46M70 60V52" {...stroke} />
        </>
      ) : null}
      {id === "trees" ? (
        <>
          <path d="M50 92V44" {...stroke} strokeWidth={3} />
          <circle cx="50" cy="34" r="22" {...stroke} />
          <circle cx="32" cy="46" r="13" {...stroke} />
          <circle cx="68" cy="46" r="13" {...stroke} />
        </>
      ) : null}
      {id === "water" ? <path d="M50 14C50 14 28 44 28 62a22 22 0 0 0 44 0C72 44 50 14 50 14Z" fill="var(--accent)" stroke="currentColor" strokeWidth="2" /> : null}
    </svg>
  );
}
