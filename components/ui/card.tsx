import { cn } from "@/lib/utils";
import * as React from "react";

type CardProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-[var(--color-border)] bg-white p-6 shadow-[0_8px_24px_rgba(11,38,74,0.06)]",
        className
      )}
      {...props}
    />
  );
}
