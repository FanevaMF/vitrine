import type { Metadata } from "next";
import { Container } from "@/core/components/Container";
import { Button } from "@/sites/agence/components/Button";
import { notFound as n } from "@/sites/agence/content";

export const metadata: Metadata = { title: n.seo.title, description: n.seo.description, robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <Container className="py-24 text-center md:py-36">
      <p className="eyebrow">404</p>
      <h1 className="text-h1 mt-4">{n.title}</h1>
      <p className="text-lead mx-auto mt-5 max-w-xl text-muted">{n.text}</p>
      <Button href="/exemples" className="mt-9">
        {n.cta}
      </Button>
    </Container>
  );
}
