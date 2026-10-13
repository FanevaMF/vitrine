import { notFound } from "next/navigation";

/** Toute adresse inconnue sous le préfixe du site : 404 rendue DANS le layout du site (voir not-found.tsx). */
export default function CatchAll() {
  notFound();
}
