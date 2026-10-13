import Link from "next/link";
import { Container } from "@/core/components/Container";
import { Logo } from "@/sites/agence/components/Logo";
import { brand, navigation } from "@/sites/agence/site.config";
import { footer } from "@/sites/agence/content";
import { catalogue } from "@/sites/agence/catalogue";

export function Footer() {
  const columns = [
    { title: footer.columns.demos, links: catalogue.map((e) => ({ label: `${e.trade} · ${e.city}`, href: `/exemples/${e.slug}` })) },
    { title: footer.columns.offer, links: navigation.map((n) => ({ label: n.label, href: n.href })) },
    { title: footer.columns.legal, links: footer.legalLinks },
  ];
  return (
    <footer className="on-dark bg-ink text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)] md:py-20">
        <div className="max-w-sm">
          <p className="inline-flex items-center gap-2.5 text-lg font-bold">
            <Logo />
            {brand.name}
          </p>
          <p className="mt-4 text-on-dark-muted">{footer.about}</p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h2 className="text-sm font-semibold tracking-normal text-white">{col.title}</h2>
            <ul className="mt-4 space-y-1">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex min-h-11 items-center text-on-dark-muted transition-colors duration-(--dur-fast) hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-on-dark-muted md:flex-row md:justify-between">
        <p>{footer.honesty}</p>
        <p>
          © {new Date().getFullYear()} {brand.name} · {footer.bottom}
        </p>
      </Container>
    </footer>
  );
}
