import { theme } from "@/sites/dentiste-bruxelles/site.config";

const c = theme.colors;
/** Dégradé de la sphère du logo, pour les images générées (icônes, partage). */
export const orbGradient = `radial-gradient(circle at 35% 35%, ${c.surface} 0%, ${c.halo1} 55%, ${c.accent} 100%)`;
