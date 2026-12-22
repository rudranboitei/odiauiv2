"use client"

import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react"
import { cn } from "@/lib/utils"

export type BubbleSide = "start" | "end"
export type BubbleVariant = "solid" | "ghost"

const SideContext = React.createContext<BubbleSide>("start")

export type BubbleGroupProps = React.ComponentProps<"div"> & { side?: BubbleSide }

/** Stacks consecutive bubbles from one sender and tightens the corners between them. */
export function BubbleGroup({ side = "start", className, ...props }: BubbleGroupProps) {
  return (
    <SideContext.Provider value={side}>
      <div
        data-slot="bubble-group"
        data-side={side}
        className={cn("flex w-full min-w-0 flex-col gap-0.5", side === "end" ? "items-end" : "items-start", className)}
        {...props}
      />
    </SideContext.Provider>
  )
}

const corners: Record<BubbleSide, string> = {
  start: "[[data-slot=bubble-group]>&:not(:first-child)]:rounded-tl-md [[data-slot=bubble-group]>&:not(:last-child)]:rounded-bl-md",
  end: "[[data-slot=bubble-group]>&:not(:first-child)]:rounded-tr-md [[data-slot=bubble-group]>&:not(:last-child)]:rounded-br-md",
}

export type BubbleProps = HTMLMotionProps<"div"> & {
  side?: BubbleSide
  variant?: BubbleVariant
}

export function Bubble({ side, variant = "solid", className, ...props }: BubbleProps) {
  const groupSide = React.useContext(SideContext)
  const resolved = side ?? groupSide
  const reduce = useReducedMotion()

  return (
    <motion.div
      data-slot="bubble"
      data-side={resolved}
      data-variant={variant}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "w-fit min-w-0 text-sm leading-relaxed [overflow-wrap:anywhere]",
        resolved === "end" && "self-end",
        variant === "ghost"
          ? "max-w-full text-foreground"
          : cn(
              "max-w-[85%] rounded-2xl px-3.5 py-2.5",
              resolved === "end" ? "bg-foreground text-background" : "bg-muted text-foreground",
              corners[resolved],
            ),
        className,
      )}
      {...props}
    />
  )
}

export default Bubble;
