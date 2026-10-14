"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRef, type ReactNode } from "react";

type Props = {
  items: ReadonlyArray<{ label: string; href: string }>;
  labels: { menu: string; open: string; close: string; nav: string };
  action: { label: string; href: string };
  secondary: { label: string; href: string };
  /** Contenu supplémentaire en bas du panneau (sélecteur de langue). */
  extra?: ReactNode;
};

/** Menu mobile en <dialog> modal : focus piégé, Échap et inertie du fond gérés nativement ; panneau coulissant en CSS. */
export function MobileMenu({ items, labels, action, secondary, extra }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  const round = "inline-flex size-11 items-center justify-center rounded-full border border-accent/50 text-ink transition-colors duration-(--dur-fast) hover:border-accent";

  return (
    <div>
      <button type="button" onClick={() => ref.current?.showModal()} className={round} aria-haspopup="dialog">
        <span className="sr-only">{labels.open}</span>
        <Menu aria-hidden="true" className="size-5" />
      </button>
      <dialog
        ref={ref}
        aria-label={labels.menu}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
        className="drawer m-0 ml-auto h-full max-h-none w-[min(23rem,90vw)] border-l border-accent/30 bg-alt p-6 text-ink backdrop:bg-night/70"
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-xl">{labels.menu}</span>
          <button type="button" onClick={close} className={round}>
            <span className="sr-only">{labels.close}</span>
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <nav aria-label={labels.nav} className="mt-8">
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="flex min-h-12 items-center border-b border-line/60 px-1 font-display text-2xl hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 flex flex-col gap-3">
          <Link href={action.href} onClick={close} className="inline-flex min-h-13 items-center justify-center bg-accent px-6 font-semibold text-night">
            {action.label}
          </Link>
          <Link href={secondary.href} onClick={close} className="inline-flex min-h-13 items-center justify-center border border-accent/50 px-6 font-semibold">
            {secondary.label}
          </Link>
        </div>
        {extra ? <div className="mt-8">{extra}</div> : null}
      </dialog>
    </div>
  );
}
