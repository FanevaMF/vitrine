import { SITE_BASE } from "@/sites/plombier-lyon/base";
import type { Metadata } from "next";
import { BadgeCheck, User } from "lucide-react";
import { Breadcrumb } from "@/sites/plombier-lyon/components/ui/Breadcrumb";
import { MediaFrame } from "@/sites/plombier-lyon/components/ui/MediaFrame";
import { Reveal } from "@/sites/plombier-lyon/components/ui/Reveal";
import { IconPill } from "@/sites/plombier-lyon/components/ui/IconPill";
import { Card } from "@/sites/plombier-lyon/components/ui/Card";
import { Section } from "@/sites/plombier-lyon/components/ui/Section";
import { SectionTitle } from "@/sites/plombier-lyon/components/ui/SectionTitle";
import { FinalCta } from "@/sites/plombier-lyon/components/sections/FinalCta";
import { PageIntro } from "@/sites/plombier-lyon/components/sections/PageIntro";
import { TrustBadges } from "@/sites/plombier-lyon/components/sections/TrustBadges";
import { buildMetadata } from "@/sites/plombier-lyon/lib/seo";
import { business, ctas, pages, uiLabels } from "@/sites/plombier-lyon/site.config";

export const metadata: Metadata = buildMetadata({ seo: pages.about.seo, path: `${SITE_BASE}/a-propos` });

export default function AboutPage() {
  const a = pages.about;
  return (
    <>
      <Breadcrumb
        label={uiLabels.breadcrumb}
        crumbs={[
          { label: uiLabels.home, href: SITE_BASE },
          { label: a.h1, href: `${SITE_BASE}/a-propos` },
        ]}
      />
      <PageIntro title={a.h1} intro={a.intro} />

      <Section labelledBy="about-manager">
        <div className="grid items-start gap-8 md:grid-cols-[280px_1fr] md:gap-14">
          <MediaFrame
            image={a.manager.photo}
            sizes="280px"
            className="aspect-[4/5] rounded-(--radius-card) shadow-soft"
            fallbackIcon={<User strokeWidth={1.25} />}
          />
          <div>
            <h2 id="about-manager" className="text-h2 font-bold">
              {a.manager.name}
            </h2>
            <p className="mt-1 font-semibold text-brand-600">{a.manager.role}</p>
            <blockquote className="mt-4 border-l-4 border-brand-600 pl-5 text-lead italic text-brand">{a.manager.quote}</blockquote>
            {a.manager.bio.map((para) => (
              <p key={para} className="mt-4">
                {para}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <TrustBadges items={a.stats} />

      <Section tone="light" labelledBy="about-team">
        <SectionTitle id="about-team" title={business.name} />
        <ul className="grid gap-5 sm:grid-cols-3">
          {a.team.map((m, i) => (
            <Reveal as="li" key={m.name} index={i}>
              <Card interactive className="h-full">
                <p className="font-bold text-brand">{m.name}</p>
                <p className="text-muted">{m.role}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section labelledBy="about-certs">
        <SectionTitle id="about-certs" title={a.certificationsTitle} subtitle={a.certificationsNote} />
        <ul className="grid gap-5 md:grid-cols-2">
          {a.certifications.map((c, i) => (
            <Reveal as="li" key={c.name} index={i}>
              <Card interactive className="flex h-full gap-4">
                <IconPill icon={BadgeCheck} />
                <div>
                  <h3 className="text-h3 font-bold">{c.name}</h3>
                  <p className="mt-1 text-muted">{c.text}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="light" labelledBy="about-values">
        <SectionTitle id="about-values" title={a.values.title} />
        <ul className="grid gap-5 md:grid-cols-3">
          {a.values.items.map((v, i) => (
            <Reveal as="li" key={v.title} index={i}>
              <Card className="h-full">
                <span aria-hidden="true" className="font-heading text-4xl font-extrabold text-accent-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-h3 font-bold">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <FinalCta
        id="about-cta"
        title={a.cta.title}
        text={a.cta.text}
        primaryCta={{ label: ctas.callLong, href: business.phoneHref }}
        secondaryCta={{ label: ctas.quoteLong, href: ctas.quoteHref }}
      />
    </>
  );
}
