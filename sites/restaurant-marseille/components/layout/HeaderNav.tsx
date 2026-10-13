"use client";

import { SITE_BASE } from "@/sites/restaurant-marseille/base";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/core/lib/utils";

type Props = { items: ReadonlyArray<{ label: string; href: string }>; label: string };

export function HeaderNav({ items, label }: Props) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const current = item.href === SITE_BASE ? pathname === SITE_BASE : pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center whitespace-nowrap px-2 font-semibold text-brand xl:px-3",
                  "after:absolute after:inset-x-2 xl:after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-600 after:transition-transform after:duration-(--dur-base) after:ease-(--ease-out) after:content-['']",
                  "hover:after:scale-x-100",
                  current && "after:scale-x-100",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
