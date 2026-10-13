import { Reveal } from "@/sites/plombier-lyon/components/ui/Reveal";
import { cn } from "@/core/lib/utils";

type Props = { id?: string; title: string; subtitle?: string; className?: string; as?: "h1" | "h2"; tone?: "light" | "dark" };

export function SectionTitle({ id, title, subtitle, className, as: Tag = "h2", tone = "light" }: Props) {
  return (
    <Reveal className={cn("mb-10 max-w-3xl md:mb-14", className)}>
      <Tag id={id} className={cn("text-h2 font-bold", tone === "dark" && "text-white")}>
        {title}
      </Tag>
      {subtitle ? <p className={cn("mt-4 text-lead", tone === "dark" ? "text-on-dark-muted" : "text-muted")}>{subtitle}</p> : null}
    </Reveal>
  );
}
