import { LegalPage } from "@/sites/agence/components/LegalPage";
import { privacyPage as p } from "@/sites/agence/content";
import { buildMetadata } from "@/sites/agence/lib/seo";

export const metadata = buildMetadata({ seo: p.seo, path: "/confidentialite" });

export default function Confidentialite() {
  return <LegalPage title={p.title} path="/confidentialite" draft={p.draft} sections={p.sections} />;
}
