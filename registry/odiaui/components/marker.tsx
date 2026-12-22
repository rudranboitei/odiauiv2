"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

export type MarkerProps = React.ComponentProps<"div"> & {
  variant?: "inline" | "divider" | "card"
  /** Shows a spinner for work in progress. */
  loading?: boolean
}

export function Marker({ variant = "inline", loading = false, className, children, ...props }: MarkerProps) {
  const reduce = useReducedMotion()

  return (
    <div
      role={loading ? "status" : undefined}
      className={cn(
        "flex w-full items-center gap-2 text-xs text-muted-foreground",
        variant === "divider" && "gap-3 before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border",
        variant === "card" && "rounded-lg border border-border bg-card px-3 py-2",
        className,
      )}
      {...props}
    >
      {loading && (
        <motion.span
          aria-hidden
          className="size-3 shrink-0 rounded-full border-2 border-current border-t-transparent"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 0.8, ease: "linear", repeat: Infinity }}
        />
      )}
      <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
    </div>
  )
}

export default Marker;
