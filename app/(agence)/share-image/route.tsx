import OpenGraphImage from "../opengraph-image";

/** Image de partage à adresse stable (Next suffixe opengraph-image dans un groupe de routes) : lib/seo.ts pointe ici. */
export const dynamic = "force-static";

export function GET() {
  return OpenGraphImage();
}
