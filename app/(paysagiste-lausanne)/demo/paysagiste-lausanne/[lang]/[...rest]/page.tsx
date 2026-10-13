import { notFound } from "next/navigation";

/** Toute adresse inconnue sous /fr, /en ou /de : 404 rendue DANS le layout de la langue (voir not-found.tsx). */
export default function CatchAll() {
  notFound();
}
