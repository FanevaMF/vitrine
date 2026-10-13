import Link from "next/link";
import type { ReactNode } from "react";
import { LogoMark } from "@/sites/dentiste-bruxelles/components/brand/LogoMark";
import { Button } from "@/sites/dentiste-bruxelles/components/ui/Button";
import { Container } from "@/core/components/Container";
import { HeaderNav } from "@/sites/dentiste-bruxelles/components/layout/HeaderNav";
import { MobileMenu } from "@/sites/dentiste-bruxelles/components/layout/MobileMenu";

type NavItem = { label: string; href: string };

type Props = {
  homeHref: string;
  name: string;
  logoAria: string;
  navigation: ReadonlyArray<NavItem>;
  navLabel: string;
  menuLabels: { menu: string; open: string; close: string; nav: string };
  languageSwitcher: ReactNode;
  action: NavItem;
  secondary: NavItem;
};

/** En-tête collant en verre dépoli (fond lait translucide, flou) ; hauteur fixe : aucun décalage de mise en page. */
export function Header({ homeHref, name, logoAria, navigation, navLabel, menuLabels, languageSwitcher, action, secondary }: Props) {
  return (
    <header className="sticky top-0 z-30 h-(--header-h) border-b border-accent/12 bg-page/92 backdrop-blur-[14px]">
      <Container className="flex h-full items-center justify-between gap-4">
        <Link href={homeHref} aria-label={logoAria} className="inline-flex min-h-11 items-center gap-2.5 font-display text-[1.65rem] font-semibold tracking-[-0.05em] text-brand">
          <LogoMark className="breath-dot size-7" />
          {name.toLocaleLowerCase("fr")}
        </Link>
        <HeaderNav items={navigation} label={navLabel} />
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">{languageSwitcher}</div>
          <div className="hidden lg:block">
            <Button href={action.href} className="min-h-11 px-5 py-2 text-base" arrow={false}>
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
