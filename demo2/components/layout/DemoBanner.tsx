type Props = { text: string; linkLabel: string; linkHref: string };

export function DemoBanner({ text, linkLabel, linkHref }: Props) {
  return (
    <div className="on-dark bg-brand px-4 py-2 text-center text-sm text-white">
      <p>
        {text}{" "}
        <a href={linkHref} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-2 hover:text-accent-dark">
          {linkLabel}
        </a>
      </p>
    </div>
  );
}
