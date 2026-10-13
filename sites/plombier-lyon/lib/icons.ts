import { Bath, BadgeCheck, Check, Clock, Droplet, Flame, ShieldCheck, Sparkles, Tag, Waves, Wrench, type LucideIcon } from "lucide-react";
import type { Service } from "@/sites/plombier-lyon/site.config";

/** Icônes des services : clés = `Service["icon"]` (site.config.ts), vérifiées par le compilateur. */
export const serviceIcons: Record<Service["icon"], LucideIcon> = {
  droplet: Droplet,
  pipe: Waves,
  flame: Flame,
  wrench: Wrench,
  bath: Bath,
};

/** Icônes des engagements (champ `icon` de `pages.home.commitments.items`). */
export const commitmentIcons = {
  clock: Clock,
  tag: Tag,
  sparkles: Sparkles,
  shield: ShieldCheck,
} as const satisfies Record<string, LucideIcon>;

export type CommitmentIconName = keyof typeof commitmentIcons;

/** Repli si la config contient un nom d'icône inconnu : jamais de rendu vide. */
export function resolveCommitmentIcon(name: string): LucideIcon {
  return name in commitmentIcons ? commitmentIcons[name as CommitmentIconName] : BadgeCheck;
}

export { Check };
