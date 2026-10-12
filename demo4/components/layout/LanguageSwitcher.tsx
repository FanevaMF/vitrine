"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { SwitchData } from "@/lib/languageSwitch";

type Props = { current: Locale; label: string; data: SwitchData; className?: string };

/** Adresse équivalente dans la langue `target` ; accueil de cette langue si la page n'est pas reconnue (ex. 404). */
function equivalentPath(pathname: string, current: Locale, target: Locale, data: SwitchData): string {
  const [, , seg, item] = pathname.split("/");
  const section = seg ? data.sections.find((s) => s.slugs[current] === seg) : undefined;
  if (!section) return `/${target}`;
  let path = `/${target}/${section.slugs[target]}`;
  if (item && section.items) {
    const id = Object.entries(section.items[current] ?? {}).find(([, slug]) => slug === item)?.[0];
    const targetSlug = id ? section.items[target]?.[id] : undefined;
    if (targetSlug) path += `/${targetSlug}`;
  }
  return path;
}

/** Liens simples (aucun cookie, aucun JavaScript requis pour changer de langue une fois le HTML chargé). */
export function LanguageSwitcher({ current, label, data, className }: Props) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center gap-0.5 rounded-full bg-surface p-1 shadow-chip">
        {data.languages.map((l) => {
          const active = l.lang === current;
          return (
            <li key={l.lang}>
              <Link
                href={equivalentPath(pathname, current, l.lang, data)}
                lang={l.htmlLang}
                hrefLang={l.htmlLang}
                aria-label={l.native}
                aria-current={active ? "true" : undefined}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2 text-sm font-bold transition-colors duration-(--dur-fast) ${active ? "bg-brand text-white" : "text-muted hover:text-accent"}`}
              >
                {l.short}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
