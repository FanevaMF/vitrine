"use client";

import { SITE_BASE } from "@/sites/restaurant-marseille/base";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/core/lib/utils";

type Item = { label: string; href: string };
type Props = { items: ReadonlyArray<Item>; label: string; center: ReactNode; end?: ReactNode };

const linkClass = cn(
  "eyebrow relative inline-flex min-h-11 items-center whitespace-nowrap px-2 text-brand xl:px-3",
  "after:absolute after:inset-x-2 xl:after:inset-x-3 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-(--dur-base) after:ease-(--ease-out) after:content-['']",
  "hover:after:scale-x-100",
);

/**
 * Navigation « logo centré » (bureau) : les liens se répartissent de part et d'autre du nom.
 * Une seule zone de navigation pour les lecteurs d'écran ; l'accueil est porté par le logo.
 */
export function HeaderNavSplit({ items, label, center, end }: Props) {
  const pathname = usePathname();
  const links = items.filter((i) => i.href !== SITE_BASE);
  const half = Math.ceil(links.length / 2);
  const render = (list: ReadonlyArray<Item>) =>
    list.map((item) => {
      const current = pathname.startsWith(item.href);
      return (
        <li key={item.href}>
          <Link href={item.href} aria-current={current ? "page" : undefined} className={cn(linkClass, current && "after:scale-x-100")}>
            {item.label}
          </Link>
        </li>
      );
    });
  return (
    <nav aria-label={label} className="hidden h-full grid-cols-[1fr_auto_1fr] items-center gap-6 lg:grid">
      <ul className="flex items-center gap-1">{render(links.slice(0, half))}</ul>
      {center}
      <div className="flex items-center justify-end gap-1">
        <ul className="flex items-center gap-1">{render(links.slice(half))}</ul>
        {end}
      </div>
    </nav>
  );
}
