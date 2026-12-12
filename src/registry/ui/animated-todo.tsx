"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

export type Todo = { id: string; label: string; done?: boolean }

type AnimatedTodoProps = {
  defaultItems: Todo[]
  onItemsChange?: (items: Todo[]) => void
  /** Time the struck-through row stays in place before sinking. */
  settleDelay?: number
  /** Accent colour of the filled check. */
  accent?: string
  className?: string
}

export function AnimatedTodo({
  defaultItems,
  onItemsChange,
  settleDelay = 1500,
  accent = "#f0540f",
  className,
}: AnimatedTodoProps) {
  const [items, setItems] = React.useState(defaultItems)
  // Ids already moved to the bottom, in the order they were completed.
  const [sunk, setSunk] = React.useState(() => defaultItems.filter((t) => t.done).map((t) => t.id))
  const timers = React.useRef(new Map<string, number>())
  const reduce = useReducedMotion()

  React.useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((t) => window.clearTimeout(t))
  }, [])

  const toggle = (id: string) => {
    const next = items.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    setItems(next)
    onItemsChange?.(next)
    window.clearTimeout(timers.current.get(id))
    if (next.find((t) => t.id === id)?.done) {
      timers.current.set(id, window.setTimeout(() => setSunk((s) => [...s, id]), settleDelay))
    } else {
      setSunk((s) => s.filter((x) => x !== id))
    }
  }

  const ordered = [
    ...items.filter((t) => !sunk.includes(t.id)),
    ...sunk.flatMap((id) => items.filter((t) => t.id === id)),
  ]

  return (
    <ul className={cn("flex flex-col items-start gap-2", className)}>
      {ordered.map((todo) => {
        const done = !!todo.done
        return (
          <motion.li
            key={todo.id}
            layout={reduce ? false : "position"}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
            className={cn("relative max-w-full", sunk.includes(todo.id) ? "z-0" : "z-10")}
          >
            <motion.button
              type="button"
              role="checkbox"
              aria-checked={done}
              onClick={() => toggle(todo.id)}
              animate={{
                x: done && !sunk.includes(todo.id) && !reduce ? 6 : 0,
                transition: { duration: 0.4, delay: done ? 0.45 : 0, ease: "easeInOut" },
              }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              className={cn(
                "group flex max-w-full items-center gap-3 rounded-xl py-2.5 pl-2.5 pr-4 text-left text-sm",
                "bg-white shadow-[0_1px_2px_rgb(0_0_0/0.05),0_4px_12px_rgb(0_0_0/0.03)] dark:bg-neutral-900",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              )}
            >
              <span className="relative grid size-5 shrink-0 place-items-center">
                {done && !reduce && (
                  <motion.span
                    aria-hidden
                    className="absolute inset-0 rounded-full"
                    style={{ background: accent }}
                    initial={{ scale: 1, opacity: 0.35 }}
                    animate={{ scale: 2, opacity: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                )}
                <span
                  className={cn(
                    "absolute inset-0 rounded-full border transition-colors duration-300",
                    !done && "border-neutral-200 group-hover:border-neutral-400 dark:border-neutral-700"
                  )}
                  style={done ? { background: accent, borderColor: accent } : undefined}
                />
                <svg viewBox="0 0 20 20" className="relative size-5 fill-none stroke-white" aria-hidden>
                  <motion.path
                    d="M6 10.5l2.7 2.7L14 7.8"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={false}
                    animate={{ pathLength: done ? 1 : 0, opacity: done ? 1 : 0 }}
                    transition={{ duration: reduce ? 0 : 0.35, delay: done && !reduce ? 0.2 : 0 }}
                  />
                </svg>
              </span>
              {/* A background line (not text-decoration) so the strike can sweep across, even when wrapped. */}
              <span
                className={cn(
                  "box-decoration-slice bg-[linear-gradient(currentColor,currentColor)] bg-[position:0_55%] bg-no-repeat",
                  "inline transition-[background-size,color] ease-in-out motion-reduce:transition-none",
                  done
                    ? "delay-200 duration-700 bg-[length:100%_1px] text-neutral-400 dark:text-neutral-500"
                    : "duration-300 bg-[length:0%_1px] text-neutral-800 dark:text-neutral-100"
                )}
              >
                {todo.label}
              </span>
            </motion.button>
          </motion.li>
        )
      })}
    </ul>
  )
}
