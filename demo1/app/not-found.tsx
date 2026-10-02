import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { business, ctas, pages, settings } from "@/site.config";
import { formatPhone } from "@/lib/format";

export const metadata: Metadata = {
  title: pages.notFound.seo.title,
  description: pages.notFound.seo.description,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  const n = pages.notFound;
  return (
    <Container className="py-24 text-center md:py-32">
      <h1 className="text-h1 font-extrabold">{n.title}</h1>
      <p className="mt-4 text-lead text-muted">{n.text}</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button href="/">{n.cta}</Button>
        <Button href={business.phoneHref} variant="secondary">
          {ctas.call} {formatPhone(business.phone, settings.country)}
        </Button>
      </div>
    </Container>
  );
}
