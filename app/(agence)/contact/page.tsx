import { Mail } from "lucide-react";
import { Container } from "@/core/components/Container";
import { ContactForm } from "@/sites/agence/components/ContactForm";
import { PageIntro } from "@/sites/agence/components/PageIntro";
import { catalogue } from "@/sites/agence/catalogue";
import { contactPage as c, ui } from "@/sites/agence/content";
import { buildMetadata } from "@/sites/agence/lib/seo";
import { brand } from "@/sites/agence/site.config";

export const metadata = buildMetadata({ seo: c.seo, path: "/contact" });

export default function Contact() {
  const demos = catalogue.map((e) => ({ slug: e.slug, label: `${e.name} — ${e.trade.toLowerCase()} à ${e.city}` }));
  return (
    <>
      <PageIntro crumbs={[{ label: ui.home, href: "/" }, { label: c.eyebrow, href: "/contact" }]} eyebrow={c.eyebrow} title={c.title} lead={c.lead} />
      <section className="py-12 md:py-16">
        <Container className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <ContactForm labels={c.form} demos={demos} privacyHref="/confidentialite" email={brand.email} />
          <aside className="space-y-4">
            <div className="rounded-[1.5rem] bg-alt p-6">
              <p className="flex items-center gap-2 font-semibold">
                <Mail aria-hidden="true" className="size-5 text-accent" />
                {c.emailLabel}
              </p>
              <p className="mt-2">
                <a href={`mailto:${brand.email}`} className="font-semibold text-accent underline underline-offset-4">
                  {brand.email}
                </a>
                {brand.emailPending ? <span className="ml-2 rounded-full bg-surface px-2 py-0.5 text-xs font-semibold text-muted">{ui.pending}</span> : null}
              </p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
