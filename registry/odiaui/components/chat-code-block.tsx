"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

export type CodeBlockProps = Omit<React.ComponentProps<"div">, "children" | "title"> & {
  code: string
  title?: string
  showLineNumbers?: boolean
}

type CopyState = "idle" | "copied" | "failed"

const labels: Record<CopyState, string> = { idle: "Copy", copied: "Copied", failed: "Failed" }

export function CodeBlock({ code, title = "Code", showLineNumbers = false, className, ...props }: CodeBlockProps) {
  const [state, setState] = React.useState<CopyState>("idle")
  const timer = React.useRef<number | undefined>(undefined)
  const reduce = useReducedMotion()
  const source = code.replace(/\n$/, "")

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(source)
      setState("copied")
    } catch {
      setState("failed")
    }
    timer.current = window.setTimeout(() => setState("idle"), 1500)
  }

  return (
    <div className={cn("w-full min-w-0 overflow-hidden rounded-xl border border-border bg-card text-left text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between gap-3 border-b border-border py-1 pl-3.5 pr-1.5">
        <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">{title}</span>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy code"
          className="h-7 w-16 shrink-0 overflow-hidden rounded-md text-xs font-medium text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={state}
              className="block"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.1 }}
            >
              {labels[state]}
            </motion.span>
          </AnimatePresence>
        </button>
        <span className="sr-only" aria-live="polite">{state === "idle" ? "" : labels[state]}</span>
      </div>
      <div
        tabIndex={0}
        role="region"
        aria-label={title}
        className="flex overflow-x-auto font-mono text-[13px] leading-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        {showLineNumbers && (
          <pre aria-hidden className="sticky left-0 shrink-0 select-none bg-card py-3 pl-3.5 pr-1 text-right text-muted-foreground">
            {source.split("\n").map((_, index) => index + 1).join("\n")}
          </pre>
        )}
        <pre className="flex-1 px-3.5 py-3">
          <code>{source}</code>
        </pre>
      </div>
    </div>
  )
}

export default CodeBlock;
