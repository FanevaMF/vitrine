import { LegalPage } from "@/sites/agence/components/LegalPage";
import { legalPage as p } from "@/sites/agence/content";
import { buildMetadata } from "@/sites/agence/lib/seo";

export const metadata = buildMetadata({ seo: p.seo, path: "/mentions-legales" });

export default function MentionsLegales() {
  return <LegalPage title={p.title} path="/mentions-legales" draft={p.draft} sections={p.sections} />;
}
