import { BadgeCheck, Check, Clock, Fish, Handshake, Leaf, ShieldCheck, Sparkles, Sprout, Tag, type LucideIcon } from "lucide-react";

/** Icônes des engagements (champ `icon` des listes d'engagements de site.config.ts). */
export const commitmentIcons = {
  clock: Clock,
  tag: Tag,
  sparkles: Sparkles,
  shield: ShieldCheck,
  fish: Fish,
  leaf: Leaf,
  sprout: Sprout,
  handshake: Handshake,
} as const satisfies Record<string, LucideIcon>;

export type CommitmentIconName = keyof typeof commitmentIcons;

/** Repli si la config contient un nom d'icône inconnu : jamais de rendu vide. */
export function resolveCommitmentIcon(name: string): LucideIcon {
  return name in commitmentIcons ? commitmentIcons[name as CommitmentIconName] : BadgeCheck;
}

export { Check };
