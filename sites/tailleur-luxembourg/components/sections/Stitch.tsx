import { cn } from "@/core/lib/utils";

/** Couture dorée en pointillé ; avec `sew`, un cache glisse et la dévoile (le fil se coud sous le titre). */
export function Stitch({ sew = false, className, coverClass = "bg-page" }: { sew?: boolean; className?: string; coverClass?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative block h-px max-w-[32rem] bg-[repeating-linear-gradient(90deg,var(--accent)_0_10px,transparent_10px_17px)]", className)}>
      {sew ? <span className={cn("stitch-cover absolute -inset-x-px -inset-y-1", coverClass)} /> : null}
    </span>
  );
}
