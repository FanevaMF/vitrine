/** Nuancier d'une démo : pastilles de couleur, avec le code en clair pour les lecteurs d'écran et au survol. */
export function Swatches({ colors, size = "sm" }: { colors: { label: string; hex: string }[]; size?: "sm" | "lg" }) {
  if (size === "lg") {
    return (
      <ul className="grid grid-cols-3 gap-3">
        {colors.map((c) => (
          <li key={c.label} className="overflow-hidden rounded-2xl ring-1 ring-line">
            <span className="block h-16" style={{ background: c.hex }} aria-hidden="true" />
            <span className="block bg-surface px-3 py-2 text-sm">
              <span className="font-semibold">{c.label}</span> <span className="font-mono text-muted">{c.hex}</span>
            </span>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="flex -space-x-1.5">
      {colors.map((c) => (
        <li key={c.label} title={`${c.label} ${c.hex}`} className="size-6 rounded-full ring-2 ring-surface" style={{ background: c.hex }}>
          <span className="sr-only">
            {c.label} {c.hex}
          </span>
        </li>
      ))}
    </ul>
  );
}
