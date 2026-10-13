import Link from "next/link";
import { Container } from "@/core/components/Container";
import { Button } from "@/sites/agence/components/Button";
import { Logo } from "@/sites/agence/components/Logo";
import { Nav } from "@/sites/agence/components/Nav";
import { brand, navigation } from "@/sites/agence/site.config";
import { ui } from "@/sites/agence/content";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/95 backdrop-blur-sm">
      <Container className="relative flex h-18 items-center justify-between gap-4">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 text-lg font-bold tracking-tight" aria-label={`${brand.name} — ${ui.home}`}>
          <Logo />
          {brand.name}
        </Link>
        <div className="flex items-center gap-3">
          <Nav items={navigation} label={ui.mainNav} menuLabel={ui.menu} cta={{ label: ui.cta, href: "/contact" }} />
          {/* Enveloppe : la classe inline-flex du bouton l'emporterait sur hidden (journaux D15 et D9). */}
          <div className="hidden lg:block">
            <Button href="/contact">{ui.cta}</Button>
          </div>
        </div>
      </Container>
    </header>
  );
}
