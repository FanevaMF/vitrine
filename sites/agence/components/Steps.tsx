/** Étapes numérotées de la méthode (liste ordonnée). `detailed` ajoute le paragraphe de détail. */
export function Steps({ items, detailed = false }: { items: readonly { title: string; text: string; detail: string }[]; detailed?: boolean }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-[1.75rem] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
      {items.map((step, i) => (
        <li key={step.title} className="reveal flex flex-col gap-3 bg-surface p-6 sm:p-8">
          <span className="font-mono text-sm font-semibold text-accent" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl tracking-tight">{step.title}</h3>
          <p className="text-muted">{step.text}</p>
          {detailed ? <p className="text-sm text-muted">{step.detail}</p> : null}
        </li>
      ))}
    </ol>
  );
}
