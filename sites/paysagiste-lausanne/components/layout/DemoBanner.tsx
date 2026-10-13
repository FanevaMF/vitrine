import { BackToPlatform } from "@/core/components/BackToPlatform";

type Props = { back: { href: string; label: string }; text: string; linkLabel: string; linkHref: string };

export function DemoBanner({ back, text, linkLabel, linkHref }: Props) {
  return (
    <div className="on-dark flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-brand px-4 py-2 text-center text-sm text-white">
      <BackToPlatform href={back.href} label={back.label} />
      <p>
        {text}{" "}
        <a href={linkHref} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-2 hover:text-accent-dark">
          {linkLabel}
        </a>
      </p>
    </div>
  );
}
