import { Reveal } from "@/sites/restaurant-marseille/components/ui/Reveal";
import { cn } from "@/core/lib/utils";

type Props = {
  id?: string;
  title: string;
  subtitle?: string;
  /** Sur-titre (ex. « II — La carte ») ; remplace le filet décoratif. */
  kicker?: string;
  className?: string;
  as?: "h1" | "h2";
  tone?: "light" | "dark";
};

export function SectionTitle({ id, title, subtitle, kicker, className, as: Tag = "h2", tone = "light" }: Props) {
  return (
    <Reveal className={cn("mb-10 max-w-3xl md:mb-14", className)}>
      {kicker ? <p className={cn("eyebrow mb-4", tone === "dark" ? "text-on-dark-muted" : "text-muted")}>{kicker}</p> : null}
      <Tag id={id} className={cn(!kicker && "section-rule", "text-h2 font-display", tone === "dark" && "text-white")}>
        {title}
      </Tag>
      {subtitle ? <p className={cn("mt-4 text-lead", tone === "dark" ? "text-on-dark-muted" : "text-muted")}>{subtitle}</p> : null}
    </Reveal>
  );
}
