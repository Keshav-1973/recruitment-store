import { cn } from "@/lib/utils";

interface BadgeProps {
  text: string;
  className?: string;
}

export function Badge({ text, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]",
        className
      )}
    >
      {text}
    </span>
  );
}
