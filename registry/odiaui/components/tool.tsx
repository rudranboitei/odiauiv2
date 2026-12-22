"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

export type ToolStatus = "running" | "success" | "error" | "denied"

export type ToolProps = React.ComponentProps<"div"> & {
  name: string
  status?: ToolStatus
  input?: string
  output?: string
  defaultOpen?: boolean
}

const statusLabel: Record<ToolStatus, string> = { running: "Running", success: "Ran", error: "Failed", denied: "Denied" }

export function Tool({ name, status = "success", input, output, defaultOpen = false, className, ...props }: ToolProps) {
  const [open, setOpen] = React.useState(defaultOpen)
  const id = React.useId()
  const reduce = useReducedMotion()
  const expandable = Boolean(input || output)

  return (
    <div data-status={status} className={cn("w-full min-w-0 text-sm", className)} {...props}>
      <button
        type="button"
        disabled={!expandable}
        aria-expanded={expandable ? open : undefined}
        aria-controls={expandable ? id : undefined}
        onClick={() => setOpen(!open)}
        className="flex max-w-full items-center gap-2 rounded-md py-0.5 text-left text-muted-foreground outline-none transition-colors enabled:hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default"
      >
        <motion.span
          aria-hidden
          className={cn(
            "size-2 shrink-0 rounded-full",
            status === "error" ? "bg-destructive" : status === "success" ? "bg-foreground" : "border border-current",
          )}
          animate={status === "running" && !reduce ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
          transition={status === "running" ? { duration: 1.1, repeat: Infinity } : { duration: 0.15 }}
        />
        <span className={cn("shrink-0 font-medium", status === "error" && "text-destructive")}>{statusLabel[status]}</span>
        <span className="truncate font-mono text-xs">{name}</span>
        {expandable && (
          <motion.svg viewBox="0 0 24 24" className="size-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden initial={false} animate={{ rotate: open ? 90 : 0 }} transition={{ duration: reduce ? 0 : 0.15 }}>
            <path d="m9 6 6 6-6 6" />
          </motion.svg>
        )}
      </button>
      {expandable && (
        <div id={id}>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                className="overflow-hidden"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
              >
                <dl className="mt-1.5 space-y-2 rounded-lg border border-border bg-card p-3 text-card-foreground">
                  {([["Input", input], ["Output", output]] as const).map(
                    ([label, value]) =>
                      value && (
                        <div key={label}>
                          <dt className="text-[11px] font-medium text-muted-foreground">{label}</dt>
                          <dd>
                            <pre tabIndex={0} className="max-h-48 overflow-auto font-mono text-xs leading-5 outline-none focus-visible:ring-2 focus-visible:ring-ring">{value}</pre>
                          </dd>
                        </div>
                      ),
                  )}
                </dl>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}

export default Tool;
