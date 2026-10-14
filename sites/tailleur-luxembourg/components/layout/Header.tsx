import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/sites/tailleur-luxembourg/components/brand/LogoMark";
import { Button } from "@/sites/tailleur-luxembourg/components/ui/Button";
import { Container } from "@/core/components/Container";
import { HeaderNav } from "@/sites/tailleur-luxembourg/components/layout/HeaderNav";
import { MobileMenu } from "@/sites/tailleur-luxembourg/components/layout/MobileMenu";

type NavItem = { label: string; href: string };

type Props = {
  homeHref: string;
  name: string;
  sub: string;
  logoAria: string;
  navigation: ReadonlyArray<NavItem>;
  navLabel: string;
  menuLabels: { menu: string; open: string; close: string; nav: string };
  languageSwitcher: ReactNode;
  action: NavItem;
  secondary: NavItem;
};

/** En-tête collant nuit translucide, filet doré ; hauteur fixe : aucun décalage de mise en page. */
export function Header({ homeHref, name, sub, logoAria, navigation, navLabel, menuLabels, languageSwitcher, action, secondary }: Props) {
  return (
    <header className="sticky top-0 z-30 h-(--header-h) border-b border-accent/25 bg-page/85 backdrop-blur-md">
      <Container className="flex h-full items-center justify-between gap-4">
        <Link href={homeHref} aria-label={logoAria} className="inline-flex min-h-11 items-center gap-3 text-ink">
          <LogoMark className="size-10.5" />
          <span className="leading-none">
            <span className="block font-display text-[1.35rem]">{name}</span>
            <span className="mt-1.5 block whitespace-nowrap text-[0.625rem] uppercase tracking-[0.3em] text-muted">{sub}</span>
          </span>
        </Link>
        <HeaderNav items={navigation} label={navLabel} />
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">{languageSwitcher}</div>
          <div className="hidden lg:block">
            <Button href={action.href} className="min-h-11 px-5 py-2 text-sm" arrow={false}>
              {action.label}
            </Button>
          </div>
          <div className="xl:hidden">
            <MobileMenu items={navigation} labels={menuLabels} action={action} secondary={secondary} extra={<div className="sm:hidden">{languageSwitcher}</div>} />
          </div>
        </div>
      </Container>
    </header>
  );
}
