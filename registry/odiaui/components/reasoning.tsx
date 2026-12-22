"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

export type ReasoningProps = React.ComponentProps<"div"> & {
  /** Open while true, folded once it turns false, unless the reader toggled it. */
  streaming?: boolean
  /** Seconds spent thinking. */
  duration?: number
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function Reasoning({ streaming = false, duration, open, onOpenChange, className, children, ...props }: ReasoningProps) {
  const [choice, setChoice] = React.useState<boolean>()
  const expanded = open ?? choice ?? streaming
  const id = React.useId()
  const reduce = useReducedMotion()

  const toggle = () => {
    setChoice(!expanded)
    onOpenChange?.(!expanded)
  }

  return (
    <div className={cn("w-full min-w-0 text-sm text-muted-foreground", className)} {...props}>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={toggle}
        className="flex items-center gap-1.5 rounded-md py-0.5 font-medium outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {streaming ? "Thinking…" : duration === undefined ? "Reasoning" : `Thought for ${duration}s`}
        <motion.svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden initial={false} animate={{ rotate: expanded ? 90 : 0 }} transition={{ duration: reduce ? 0 : 0.15 }}>
          <path d="m9 6 6 6-6 6" />
        </motion.svg>
      </button>
      <div id={id}>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
            >
              <div className="mt-1.5 whitespace-pre-wrap border-l-2 border-border pl-3 leading-relaxed [overflow-wrap:anywhere]">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Reasoning;
