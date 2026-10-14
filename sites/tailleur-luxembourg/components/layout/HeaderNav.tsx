"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { items: ReadonlyArray<{ label: string; href: string }>; label: string };

export function HeaderNav({ items, label }: Props) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="hidden xl:block">
      <ul className="flex items-center gap-7">
        {items.map((item) => {
          const current = pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className="underline-grow inline-flex min-h-11 items-center whitespace-nowrap text-[0.95rem] text-muted transition-colors duration-(--dur-base) hover:text-ink aria-[current=page]:text-ink"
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
