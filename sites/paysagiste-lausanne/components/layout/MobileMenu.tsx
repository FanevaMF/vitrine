"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Button } from "@/sites/paysagiste-lausanne/components/ui/Button";

type Props = {
  items: ReadonlyArray<{ label: string; href: string }>;
  labels: { menu: string; open: string; close: string; nav: string };
  call: { label: string; href: string };
  action: { label: string; href: string };
  /** Contenu supplémentaire en bas du panneau (sélecteur de langue). */
  extra?: ReactNode;
};

/**
 * Menu mobile basé sur <dialog> modal : focus piégé, Échap et inertie du fond gérés nativement.
 * Panneau coulissant et fond assombri animés en CSS (`dialog.drawer`).
 */
export function MobileMenu({ items, labels, call, action, extra }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <div>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="inline-flex size-11 items-center justify-center rounded-(--radius-pill) border-2 border-brand text-brand transition-colors duration-(--dur-fast) hover:bg-brand hover:text-white"
        aria-haspopup="dialog"
      >
        <span className="sr-only">{labels.open}</span>
        <Menu aria-hidden="true" className="size-5" />
      </button>

      <dialog
        ref={ref}
        aria-label={labels.menu}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
        className="drawer m-0 ml-auto h-full max-h-none w-[min(22rem,90vw)] bg-surface p-6 text-brand backdrop:bg-brand/60"
      >
        <div className="flex items-center justify-between">
          <span className="text-lg font-display">{labels.menu}</span>
          <button
            type="button"
            onClick={close}
            className="inline-flex size-11 items-center justify-center rounded-(--radius-pill) border-2 border-brand text-brand transition-colors duration-(--dur-fast) hover:bg-brand hover:text-white"
          >
            <span className="sr-only">{labels.close}</span>
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <nav aria-label={labels.nav} className="mt-6">
          <ul className="flex flex-col gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="flex min-h-12 items-center rounded-xl px-3 text-lg font-semibold hover:bg-alt">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 flex flex-col gap-3">
          <Button href={call.href}>{call.label}</Button>
          <Link
            href={action.href}
            onClick={close}
            className="inline-flex min-h-12 items-center justify-center btn-type rounded-(--radius-control) border-2 border-brand px-6 text-brand hover:bg-brand hover:text-white"
          >
            {action.label}
          </Link>
        </div>
        {extra ? <div className="mt-6">{extra}</div> : null}
      </dialog>
    </div>
  );
}
