import type { ElementType, ReactNode } from "react";
import { cn } from "@/core/lib/utils";

type Props = { as?: ElementType; className?: string; children: ReactNode };

export function Container({ as: Tag = "div", className, children }: Props) {
  return <Tag className={cn("mx-auto w-full max-w-[1200px] px-4 sm:px-6", className)}>{children}</Tag>;
}
