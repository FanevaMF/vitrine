import type { Metadata } from "next";
import { CircleAlert, Clock, Phone, Siren } from "lucide-react";
import { Breadcrumb } from "@/sites/dentiste-bruxelles/components/ui/Breadcrumb";
import { Reveal } from "@/sites/dentiste-bruxelles/components/ui/Reveal";
import { Section, SectionHead } from "@/sites/dentiste-bruxelles/components/ui/Section";
import { PageIntro } from "@/sites/dentiste-bruxelles/components/sections/PageIntro";
import { business, emergencyHref, phoneHref, settings } from "@/sites/dentiste-bruxelles/site.config";
import { getContent, getLocale } from "@/sites/dentiste-bruxelles/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/dentiste-bruxelles/i18n/routes";
import { formatPhone } from "@/sites/dentiste-bruxelles/lib/format";
import { buildMetadata } from "@/sites/dentiste-bruxelles/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).emergency.seo, lang, paths: pathsInAllLocales("emergency") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.emergency;
  const contactHref = routePath(lang, "contact");
  const calls = [
    { icon: Clock, phone: formatPhone(business.phone, settings.country), href: phoneHref(contactHref) },
    { icon: Phone, phone: formatPhone(business.emergencyPhone, settings.country), href: emergencyHref, note: c.ui.garde.source },
    { icon: Siren, phone: "112", href: "tel:112" },
  ];
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.emergency, href: routePath(lang, "emergency") }]} />
      <PageIntro title={p.h1} intro={p.intro} />
      <Section labelledBy="emergency-who" className="pt-0 md:pt-0">
        <h2 id="emergency-who" className="mb-8 text-h2">
          {p.whoTitle}
        </h2>
        <ul className="grid gap-5 md:grid-cols-3">
          {p.who.map((w, i) => {
            const call = calls[i];
            const Icon = call.icon;
            const dark = i === 2;
            return (
              <Reveal as="li" key={w.title} index={i} className={`flex flex-col rounded-(--radius-l) p-8 shadow-soft ${dark ? "on-dark bg-brand text-page" : "bg-surface"}`}>
                <Icon aria-hidden="true" className={`size-8 ${dark ? "text-accent-dark" : "text-accent"}`} />
                <h3 className={`mt-5 text-h3 ${dark ? "text-page" : ""}`}>{w.title}</h3>
                <p className={`mt-2 ${dark ? "text-on-dark-muted" : "text-muted"}`}>{w.text}</p>
                <a href={call.href} className="mt-auto inline-flex min-h-11 items-center pt-4 font-display text-2xl font-semibold tracking-[-0.02em] underline-offset-4 hover:underline">
                  {call.phone}
                </a>
                {call.note ? <small className="text-[0.8rem] text-muted">{call.note}</small> : null}
              </Reveal>
            );
          })}
        </ul>
      </Section>
      <Section labelledBy="emergency-situations" tone="white">
        <SectionHead id="emergency-situations" title={p.situationsTitle} />
        <div className="grid gap-5 lg:grid-cols-3">
          {p.situations.map((s, i) => (
            <Reveal key={s.title} index={i} className="rounded-(--radius-l) bg-page p-8">
              <h3 className="text-h3">{s.title}</h3>
              <ol className="mt-5 space-y-3">
                {s.steps.map((step, j) => (
                  <li key={step} className="flex items-start gap-3">
                    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-bold text-accent">
                      {j + 1}
                    </span>
                    <span className="pt-0.5 text-muted">{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 flex max-w-3xl items-start gap-3 rounded-(--radius-m) bg-accent-soft px-5 py-4 text-sm text-brand">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
          {p.disclaimer}
        </p>
      </Section>
    </>
  );
}
