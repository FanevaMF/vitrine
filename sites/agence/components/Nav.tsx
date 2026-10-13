"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

type Props = { items: readonly { label: string; href: string }[]; label: string; menuLabel: string; cta: { label: string; href: string } };

const isCurrent = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

/** Navigation : liens en ligne à partir de 768 px, menu repliable (<details>, sans dépendance) en dessous. */
export function Nav({ items, label, menuLabel, cta }: Props) {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  // Le layout reste monté entre deux pages : refermer le menu après chaque navigation.
  useEffect(() => {
    menu.current?.removeAttribute("open");
  }, [pathname]);

  return (
    <>
      <nav aria-label={label} className="hidden md:block">
        <ul className="flex items-center gap-1">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                className="inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium text-muted transition-colors duration-(--dur-fast) hover:text-ink aria-[current=page]:bg-alt aria-[current=page]:text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <details ref={menu} className="group md:hidden">
        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full px-4 font-semibold ring-1 ring-inset ring-ink/15 [&::-webkit-details-marker]:hidden">
          <Menu aria-hidden="true" className="size-5 group-open:hidden" />
          <X aria-hidden="true" className="hidden size-5 group-open:block" />
          {menuLabel}
        </summary>
        <nav aria-label={label} className="absolute inset-x-0 top-full border-b border-line bg-page px-4 pb-6 pt-2 shadow-[0_24px_32px_-24px_rgb(21_22_27/0.25)]">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                  className="flex min-h-12 items-center border-b border-line text-lg font-semibold aria-[current=page]:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={cta.href} className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent px-6 font-semibold text-white">
            {cta.label}
          </Link>
        </nav>
      </details>
    </>
  );
}
