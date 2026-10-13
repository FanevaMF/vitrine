import { notFound } from "next/navigation";

/** Toute adresse inconnue hors des démos : 404 rendue dans le layout du site de l'offre (voir not-found.tsx). */
export default function CatchAll() {
  notFound();
}
