import { SITE_BASE } from "@/sites/plombier-lyon/base";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Container } from "@/core/components/Container";
import { Button } from "@/sites/plombier-lyon/components/ui/Button";
import { HeaderNav } from "@/sites/plombier-lyon/components/layout/HeaderNav";
import { MobileMenu } from "@/sites/plombier-lyon/components/layout/MobileMenu";
import { ScrollState } from "@/sites/plombier-lyon/components/layout/ScrollState";

type NavItem = { label: string; href: string };

type Props = {
  name: string;
  logoAria: string;
  navigation: ReadonlyArray<NavItem>;
  navLabel: string;
  menuLabels: { menu: string; open: string; close: string; nav: string };
  phoneLabel: string;
  phoneHref: string;
  callShort: string;
  quote: { label: string; href: string };
  /** Défilement (px) à partir duquel l'en-tête rétrécit. */
  shrinkAfter: number;
};

/**
 * En-tête collant. Le conteneur garde une hauteur fixe (pas de CLS) ; la barre interne, positionnée en absolu,
 * rétrécit et prend une ombre quand <html data-scrolled> est posé (voir ScrollState).
 */
export function Header({ name, logoAria, navigation, navLabel, menuLabels, phoneLabel, phoneHref, callShort, quote, shrinkAfter }: Props) {
  return (
    <div className="pointer-events-none sticky top-0 z-30 h-(--header-h)">
      <ScrollState threshold={shrinkAfter} />
      <header className="pointer-events-auto absolute inset-x-0 top-0 h-(--header-h) border-b border-line bg-surface/95 backdrop-blur-sm transition-[height,box-shadow] duration-(--dur-base) ease-(--ease-out) [html[data-scrolled]_&]:h-(--header-h-small) [html[data-scrolled]_&]:shadow-soft">
        <Container className="flex h-full items-center justify-between gap-4">
          <Link href={SITE_BASE} aria-label={logoAria} className="inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap font-heading text-lg font-extrabold text-brand sm:text-xl">
            <span aria-hidden="true" className="inline-flex size-9 items-center justify-center rounded-xl bg-brand text-base text-white">
              {name.charAt(0)}
            </span>
            {name}
          </Link>

          <HeaderNav items={navigation} label={navLabel} />

          <div className="hidden items-center gap-2 lg:flex xl:gap-3">
            {/* Entre lg et xl, la place manque : le bouton d'appel n'affiche que l'icône (numéro lu par les lecteurs d'écran). */}
            <Button href={phoneHref} variant="secondary" className="min-h-11 whitespace-nowrap py-2 lg:px-3 xl:px-6">
              <span className="sr-only">{callShort} : </span>
              <span className="sr-only xl:not-sr-only xl:whitespace-nowrap">{phoneLabel}</span>
            </Button>
            <Button href={quote.href} className="min-h-11 whitespace-nowrap py-2 lg:px-4 xl:px-6">
              {quote.label}
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={phoneHref}
              className="inline-flex size-11 items-center justify-center rounded-full bg-accent text-white transition-colors duration-(--dur-fast) hover:bg-accent-hover"
            >
              <Phone aria-hidden="true" className="size-5" />
              <span className="sr-only">
                {callShort} {phoneLabel}
              </span>
            </a>
            <MobileMenu items={navigation} labels={menuLabels} call={{ label: callShort, href: phoneHref }} quote={quote} />
          </div>
        </Container>
      </header>
    </div>
  );
}
