import Link from "next/link";
import { LogoMark } from "@/sites/paysagiste-lausanne/components/brand/LogoMark";
import type { ReactNode } from "react";
import { Phone } from "lucide-react";
import { Container } from "@/core/components/Container";
import { Button } from "@/sites/paysagiste-lausanne/components/ui/Button";
import { HeaderNav } from "@/sites/paysagiste-lausanne/components/layout/HeaderNav";
import { HeaderNavSplit } from "@/sites/paysagiste-lausanne/components/layout/HeaderNavSplit";
import { MobileMenu } from "@/sites/paysagiste-lausanne/components/layout/MobileMenu";
import { ScrollState } from "@/sites/paysagiste-lausanne/components/layout/ScrollState";

type NavItem = { label: string; href: string };

type Props = {
  /** Adresse de l'accueil dans la langue courante. */
  homeHref: string;
  /** Sélecteur de langue (facultatif) : affiché dans l'en-tête et dans le menu mobile. */
  languageSwitcher?: ReactNode;
  name: string;
  logoAria: string;
  navigation: ReadonlyArray<NavItem>;
  navLabel: string;
  menuLabels: { menu: string; open: string; close: string; nav: string };
  phoneLabel: string;
  phoneHref: string;
  callShort: string;
  action: { label: string; href: string };
  /** Défilement (px) à partir duquel l'en-tête rétrécit. */
  shrinkAfter: number;
  /** "classic" : logo à gauche, liens, boutons à droite · "centered" : liens de part et d'autre du nom centré. */
  layout?: "classic" | "centered" | "floating";
};

/**
 * En-tête collant. Le conteneur garde une hauteur fixe (pas de CLS) ; la barre interne, positionnée en absolu,
 * rétrécit et prend une ombre quand <html data-scrolled> est posé (voir ScrollState).
 */
export function Header({ homeHref, languageSwitcher, name, logoAria, navigation, navLabel, menuLabels, phoneLabel, phoneHref, callShort, action, shrinkAfter, layout = "classic" }: Props) {
  const logo = (
    <Link href={homeHref} aria-label={logoAria} className="inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap text-lg font-display text-brand sm:text-xl [html[data-logo=wordmark]_&]:text-2xl [html[data-logo=wordmark]_&]:sm:text-3xl">
      <LogoMark className="size-9 shrink-0" />
      {name}
    </Link>
  );
  const phoneIcon = (
    <a
      href={phoneHref}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-(--radius-pill) text-brand transition-colors duration-(--dur-fast) hover:bg-alt"
    >
      <Phone aria-hidden="true" className="size-5" strokeWidth={1.5} />
      <span className="sr-only">
        {callShort} {phoneLabel}
      </span>
    </a>
  );

  if (layout === "floating") {
    // Pilule flottante : détachée des bords, elle reste visible au défilement. Le conteneur ne bloque pas les clics autour.
    return (
      <div className="pointer-events-none sticky top-0 z-30 px-3 pt-3">
        <header className="pointer-events-auto mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-(--radius-pill) 2xl:max-w-7xl border border-line bg-page/85 pl-5 pr-2 backdrop-blur-md">
          {logo}
          <div className="hidden xl:block">
            <HeaderNav items={navigation} label={navLabel} />
          </div>
          <div className="hidden shrink-0 items-center gap-1.5 xl:flex">
            {languageSwitcher}
            {/* Téléphone en icône ronde : le numéro complet faisait déborder la pilule (surtout en allemand) ; il est lu par les
                lecteurs d'écran, affiché en infobulle, et visible en entier dans le pied de page et la page contact. */}
            <a
              href={phoneHref}
              title={phoneLabel}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-(--radius-pill) border-[1.5px] border-brand text-brand transition-colors duration-(--dur-fast) hover:bg-brand hover:text-white"
            >
              <Phone aria-hidden="true" className="size-5" />
              <span className="sr-only">
                {callShort} {phoneLabel}
              </span>
            </a>
            <Button href={action.href} className="min-h-11 whitespace-nowrap px-5 py-2">
              {action.label}
            </Button>
          </div>
          <div className="flex items-center gap-1 xl:hidden">
            <a
              href={phoneHref}
              className="inline-flex size-11 items-center justify-center rounded-(--radius-pill) border-[1.5px] border-brand bg-accent text-brand transition-colors duration-(--dur-fast) hover:bg-accent-hover"
            >
              <Phone aria-hidden="true" className="size-5" />
              <span className="sr-only">
                {callShort} {phoneLabel}
              </span>
            </a>
            <MobileMenu items={navigation} labels={menuLabels} call={{ label: callShort, href: phoneHref }} action={action} extra={languageSwitcher} />
          </div>
        </header>
      </div>
    );
  }

  if (layout === "centered") {
    return (
      <div className="pointer-events-none sticky top-0 z-30 h-(--header-h)">
        <ScrollState threshold={shrinkAfter} />
        <header className="pointer-events-auto absolute inset-x-0 top-0 h-(--header-h) border-b border-line bg-page/95 backdrop-blur-sm transition-[height] duration-(--dur-base) ease-(--ease-out) [html[data-scrolled]_&]:h-(--header-h-small)">
          <Container className="h-full">
            <HeaderNavSplit
              items={navigation}
              label={navLabel}
              center={<span className="[&>a]:uppercase [&>a]:tracking-[0.16em]">{logo}</span>}
              end={
                <>
                  {languageSwitcher}
                  {phoneIcon}
                  <Button href={action.href} className="ml-2 min-h-11 whitespace-nowrap px-5 py-2 text-sm">
                    {action.label}
                  </Button>
                </>
              }
            />
            {/* Mobile et tablette : menu à gauche, nom au centre, téléphone à droite. */}
            <div className="grid h-full grid-cols-[1fr_auto_1fr] items-center lg:hidden">
              <MobileMenu items={navigation} labels={menuLabels} call={{ label: callShort, href: phoneHref }} action={action} extra={languageSwitcher} />
              <span className="[&>a]:uppercase [&>a]:tracking-[0.12em]">{logo}</span>
              <div className="flex justify-end">{phoneIcon}</div>
            </div>
          </Container>
        </header>
      </div>
    );
  }

  return (
    <div className="pointer-events-none sticky top-0 z-30 h-(--header-h)">
      <ScrollState threshold={shrinkAfter} />
      <header className="pointer-events-auto absolute inset-x-0 top-0 h-(--header-h) border-b border-line bg-surface/95 backdrop-blur-sm transition-[height,box-shadow] duration-(--dur-base) ease-(--ease-out) [html[data-scrolled]_&]:h-(--header-h-small) [html[data-scrolled]_&]:shadow-soft">
        <Container className="flex h-full items-center justify-between gap-4">
          {logo}

          <HeaderNav items={navigation} label={navLabel} />

          <div className="hidden items-center gap-2 lg:flex xl:gap-3">
            {languageSwitcher}
            {/* Entre lg et xl, la place manque : le bouton d'appel n'affiche que l'icône (numéro lu par les lecteurs d'écran). */}
            <Button href={phoneHref} variant="secondary" className="min-h-11 whitespace-nowrap py-2 lg:px-3 xl:px-6">
              <span className="sr-only">{callShort} : </span>
              <span className="sr-only xl:not-sr-only xl:whitespace-nowrap">{phoneLabel}</span>
            </Button>
            <Button href={action.href} className="min-h-11 whitespace-nowrap py-2 lg:px-4 xl:px-6">
              {action.label}
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={phoneHref}
              className="inline-flex size-11 items-center justify-center rounded-(--radius-pill) border-[1.5px] border-brand bg-accent text-brand transition-colors duration-(--dur-fast) hover:bg-accent-hover"
            >
              <Phone aria-hidden="true" className="size-5" />
              <span className="sr-only">
                {callShort} {phoneLabel}
              </span>
            </a>
            <MobileMenu items={navigation} labels={menuLabels} call={{ label: callShort, href: phoneHref }} action={action} extra={languageSwitcher} />
          </div>
        </Container>
      </header>
    </div>
  );
}
