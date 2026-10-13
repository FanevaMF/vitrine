import OpengraphImage from "../opengraph-image";

/**
 * Image de partage à adresse stable : dans un groupe de routes, Next suffixe l'adresse de opengraph-image
 * (ex. opengraph-image-hh6r2y). Les pages, qui fixent openGraph.images elles-mêmes, pointent donc ici.
 */
export const dynamic = "force-static";

export function GET() {
  return OpengraphImage();
}
