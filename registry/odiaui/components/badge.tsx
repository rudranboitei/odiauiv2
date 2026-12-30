import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors select-none",
  {
    variants: {
      variant: {
        default: "border-transparent bg-fg text-bg",
        secondary: "border-line bg-panel text-fg",
        outline: "border-line bg-transparent text-muted-foreground",
        success: "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        warning: "border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400",
        destructive: "border-red-500/25 bg-red-500/10 text-red-600 dark:text-red-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /** Shows a subtle status indicator dot before the label. */
  dot?: boolean;
}

export function Badge({ className, variant = "default", dot = false, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot && (
        <span
          aria-hidden
          className={cn(
            "size-1.5 rounded-full",
            variant === "success"
              ? "bg-emerald-500"
              : variant === "warning"
                ? "bg-amber-500"
                : variant === "destructive"
                  ? "bg-red-500"
                  : "bg-current",
          )}
        />
      )}
      {children}
    </span>
  );
}

export default Badge;
export { badgeVariants };
