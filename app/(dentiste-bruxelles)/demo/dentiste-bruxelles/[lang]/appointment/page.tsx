import type { Metadata } from "next";
import { Info } from "lucide-react";
import { Breadcrumb } from "@/sites/dentiste-bruxelles/components/ui/Breadcrumb";
import { Section } from "@/sites/dentiste-bruxelles/components/ui/Section";
import { AppointmentForm } from "@/sites/dentiste-bruxelles/components/features/AppointmentForm";
import { Hours } from "@/sites/dentiste-bruxelles/components/sections/Hours";
import { PageIntro } from "@/sites/dentiste-bruxelles/components/sections/PageIntro";
import { business, emergencyHref, settings } from "@/sites/dentiste-bruxelles/site.config";
import { getContent, getLocale } from "@/sites/dentiste-bruxelles/i18n/dictionary";
import { pathsInAllLocales, routePath } from "@/sites/dentiste-bruxelles/i18n/routes";
import { formatPhone } from "@/sites/dentiste-bruxelles/lib/format";
import { buildMetadata } from "@/sites/dentiste-bruxelles/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return buildMetadata({ seo: (await getContent(lang)).appointment.seo, lang, paths: pathsInAllLocales("appointment") });
}

export default async function Page() {
  const lang = await getLocale();
  const c = await getContent(lang);
  const p = c.appointment;
  return (
    <>
      <Breadcrumb label={c.ui.breadcrumb} crumbs={[{ label: c.nav.home, href: routePath(lang, "home") }, { label: c.nav.appointment, href: routePath(lang, "appointment") }]} />
      <PageIntro title={p.h1} intro={p.intro} />
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 id="appointment-form" className="sr-only">
              {p.h1}
            </h2>
            <AppointmentForm labels={p.form} lang={lang} headingId="appointment-form" privacyHref={routePath(lang, "privacy")} simulated={settings.formMode === "simulation"} />
          </div>
          <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-(--radius-l) bg-accent-soft p-7">
              <h2 className="flex items-center gap-2 text-h3">
                <Info aria-hidden="true" className="size-6 text-accent" />
                {p.aside.title}
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {p.aside.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-(--radius-l) bg-surface p-7 shadow-soft">
              <h2 className="text-h3">{c.ui.contact.hours}</h2>
              <Hours ui={c.ui} className="mt-3" />
              <p className="mt-2 text-sm text-muted">{c.ui.hours.note}</p>
              <p className="mt-5 text-sm text-muted">{c.ui.garde.label}</p>
              <a href={emergencyHref} className="inline-flex min-h-11 items-center font-display text-2xl font-semibold underline-offset-4 hover:underline">
                {formatPhone(business.emergencyPhone, settings.country)}
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
