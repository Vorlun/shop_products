import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  withCheck?: boolean;
}

export function Badge({ children, className, withCheck = true }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground",
        className
      )}
    >
      {withCheck && <Check className="h-3.5 w-3.5 text-primary" />}
      {children}
    </span>
  );
}
