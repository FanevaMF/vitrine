import { SITE_BASE } from "@/sites/plombier-lyon/base";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CircleCheck, ShieldCheck } from "lucide-react";
import { Breadcrumb } from "@/sites/plombier-lyon/components/ui/Breadcrumb";
import { IconPill } from "@/sites/plombier-lyon/components/ui/IconPill";
import { Reveal } from "@/sites/plombier-lyon/components/ui/Reveal";
import { Card } from "@/sites/plombier-lyon/components/ui/Card";
import { JsonLd } from "@/core/components/JsonLd";
import { Section } from "@/sites/plombier-lyon/components/ui/Section";
import { SectionTitle } from "@/sites/plombier-lyon/components/ui/SectionTitle";
import { Faq } from "@/sites/plombier-lyon/components/sections/Faq";
import { FinalCta } from "@/sites/plombier-lyon/components/sections/FinalCta";
import { PageIntro } from "@/sites/plombier-lyon/components/sections/PageIntro";
import { Steps } from "@/sites/plombier-lyon/components/sections/Steps";
import { serviceIcons } from "@/sites/plombier-lyon/lib/icons";
import { buildMetadata, faqJsonLd, serviceJsonLd } from "@/sites/plombier-lyon/lib/seo";
import { business, ctas, pages, services, uiLabels } from "@/sites/plombier-lyon/site.config";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return buildMetadata({ seo: service.page.seo, path: `${SITE_BASE}/services/${service.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const p = service.page;
  const labels = uiLabels.servicePage;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd data={[serviceJsonLd(service), faqJsonLd(p.faq)]} />
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: pages.services.h1, href: `${SITE_BASE}/services` },
          { label: service.shortName, href: `${SITE_BASE}/services/${service.slug}` },
        ]}
      />
      <PageIntro title={p.h1} intro={p.intro} icon={<IconPill icon={serviceIcons[service.icon]} />} />

      <Section labelledBy="svc-when">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {[
            { id: "svc-when", block: p.whenToCall },
            { id: "svc-included", block: p.included },
          ].map(({ id, block }, i) => (
            <Reveal key={id} index={i}>
              <Card className="h-full p-7">
                <h2 id={id} className="text-h3 font-bold">
                  {block.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CircleCheck aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-brand-600" strokeWidth={1.75} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Steps id="svc-process" title={labels.processTitle} items={p.process} tone="light" />

      <Section labelledBy="svc-pricing">
        <SectionTitle id="svc-pricing" title={labels.pricingTitle} />
        <Reveal>
          <div className="max-w-3xl overflow-hidden rounded-(--radius-card) border border-line bg-surface shadow-soft">
            <table className="w-full border-collapse text-left">
              <tbody>
                {p.pricing.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-b-0">
                    <th scope="row" className="px-5 py-4 font-normal">
                      {row.label}
                    </th>
                    <td className="px-5 py-4 text-right font-bold text-brand">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm text-muted">{p.pricingNote}</p>
          <Card className="mt-6 flex max-w-3xl items-start gap-4 bg-accent-soft">
            <ShieldCheck aria-hidden="true" className="mt-1 size-7 shrink-0 text-brand-600" strokeWidth={1.75} />
            <div>
              <h3 className="font-bold text-brand">{labels.guaranteeTitle}</h3>
              <p className="mt-1">{p.guarantee}</p>
            </div>
          </Card>
        </Reveal>
      </Section>

      <Faq id="svc-faq" title={labels.faqTitle} items={p.faq} />

      <Section tone="light" labelledBy="svc-others">
        <SectionTitle id="svc-others" title={labels.otherServicesTitle} />
        <ul className="flex flex-wrap gap-3">
          {others.map((s) => (
            <li key={s.slug}>
              <Link href={`${SITE_BASE}/services/${s.slug}`} className="group inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-brand bg-surface px-5 font-semibold text-brand transition-colors duration-(--dur-fast) ease-(--ease-out) hover:bg-brand hover:text-white">
                {s.shortName}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-(--dur-fast) group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta
        id="svc-cta"
        title={p.cta.title}
        text={p.cta.text}
        primaryCta={{ label: ctas.callLong, href: business.phoneHref }}
        secondaryCta={{ label: ctas.quoteLong, href: ctas.quoteHref }}
      />
    </>
  );
}
