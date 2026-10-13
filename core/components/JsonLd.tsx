/** Objet JSON-LD (schema.org). */
export type JsonLdObject = Record<string, unknown>;

/** Injecte du JSON-LD ; "<" est échappé pour éviter toute sortie de la balise script. */
export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
