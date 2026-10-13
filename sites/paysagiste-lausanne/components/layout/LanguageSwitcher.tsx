"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_BASE } from "@/sites/paysagiste-lausanne/base";
import type { Locale } from "@/sites/paysagiste-lausanne/i18n/config";
import type { SwitchData } from "@/sites/paysagiste-lausanne/lib/languageSwitch";

type Props = { current: Locale; label: string; data: SwitchData; className?: string };

/** Adresse équivalente dans la langue `target` ; accueil de cette langue si la page n'est pas reconnue (ex. 404). L'adresse commence par SITE_BASE. */
function equivalentPath(pathname: string, current: Locale, target: Locale, data: SwitchData): string {
  const [, , seg, item] = pathname.slice(SITE_BASE.length).split("/");
  const section = seg ? data.sections.find((s) => s.slugs[current] === seg) : undefined;
  if (!section) return `${SITE_BASE}/${target}`;
  let path = `${SITE_BASE}/${target}/${section.slugs[target]}`;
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
      <ul className="flex items-center gap-1">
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
                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-(--radius-pill) px-2 text-sm font-semibold transition-colors duration-(--dur-fast) ${active ? "bg-brand text-white" : "text-brand hover:bg-alt"}`}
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
