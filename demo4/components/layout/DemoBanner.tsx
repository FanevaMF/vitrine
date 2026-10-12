type Props = { label: string; text: string; linkLabel: string; linkHref: string };

/** Bandeau de démonstration : repère `aside` étiqueté (tout le contenu de la page est dans un repère). */
export function DemoBanner({ label, text, linkLabel, linkHref }: Props) {
  return (
    <aside aria-label={label} className="on-dark bg-brand px-4 py-1.5 text-center text-sm text-page">
      <p>
        {text}{" "}
        <a href={linkHref} className="inline-flex min-h-11 items-center font-bold text-accent-dark underline underline-offset-2 hover:text-page">
          {linkLabel}
        </a>
      </p>
    </aside>
  );
}
