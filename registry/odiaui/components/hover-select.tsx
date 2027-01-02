"use client"

import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps, type Transition } from "motion/react"

import { cn } from "@/lib/utils"

type Bezier = [number, number, number, number]

const SWEEP: Bezier = [0.65, 0, 0.35, 1]
const POP: Bezier = [0.34, 1.8, 0.64, 1]
const GLIDE: Bezier = [0.22, 1, 0.36, 1]
const EDGE = 0.14
const INTERACTIVE = "a[href],button,input,select,textarea,label,summary"

const H_LINE =
  "-left-[18px] -right-[18px] h-[1.5px] bg-[linear-gradient(90deg,transparent,var(--hs-c)_22px,var(--hs-c)_calc(100%-22px),transparent)]"
const V_LINE =
  "-top-[18px] -bottom-[18px] w-[1.5px] bg-[linear-gradient(transparent,var(--hs-c)_22px,var(--hs-c)_calc(100%-22px),transparent)]"

const EDGES = [
  { axis: "scaleX", className: cn(H_LINE, "-top-px origin-left") },
  { axis: "scaleY", className: cn(V_LINE, "-right-px origin-top") },
  { axis: "scaleX", className: cn(H_LINE, "-bottom-px origin-right") },
  { axis: "scaleY", className: cn(V_LINE, "-left-px origin-bottom") },
] as const

// Petal shaped joints, sharp tips pointing along the diagonal.
const JOINTS = [
  "-left-[7px] -top-[7px] rounded-[0_100%]",
  "-right-[7px] -top-[7px] rounded-[100%_0]",
  "-bottom-[7px] -right-[7px] rounded-[0_100%]",
  "-bottom-[7px] -left-[7px] rounded-[100%_0]",
]

export interface HoverSelectProps
  extends Omit<HTMLMotionProps<"div">, "children" | "onChange"> {
  children: React.ReactNode
  /** "hover" previews and clicks to select, "click" only selects, "manual" is code only */
  trigger?: "hover" | "click" | "manual"
  selected?: boolean
  defaultSelected?: boolean
  onSelectedChange?: (selected: boolean) => void
  showHandles?: boolean
  showSize?: boolean
  showCursor?: boolean
}

export function HoverSelect({
  children,
  className,
  trigger = "hover",
  selected,
  defaultSelected = false,
  onSelectedChange,
  showHandles = true,
  showSize = false,
  showCursor = false,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  onClick,
  onKeyDown,
  ...props
}: HoverSelectProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const reduced = useReducedMotion()

  const [internal, setInternal] = React.useState(defaultSelected)
  const [hovered, setHovered] = React.useState(false)
  const [focused, setFocused] = React.useState(false)
  const [size, setSize] = React.useState({ width: 0, height: 0 })

  const isSelected = selected ?? internal
  const interactive = trigger !== "manual"
  const active = isSelected || (trigger === "hover" && (hovered || focused))

  React.useEffect(() => () => clearTimeout(timer.current), [])

  React.useEffect(() => {
    const node = ref.current
    if (!node || !showSize) return
    const observer = new ResizeObserver(() =>
      setSize({ width: node.offsetWidth, height: node.offsetHeight })
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [showSize])

  const toggle = () => {
    if (!interactive) return
    if (selected === undefined) setInternal(!isSelected)
    onSelectedChange?.(!isSelected)
  }

  // Entering is staggered. Leaving is fast and all at once.
  const t = (enter: Transition, exit: Transition = { duration: 0.15, ease: "easeIn" }) =>
    reduced ? { duration: 0 } : active ? enter : exit

  return (
    <motion.div
      ref={ref}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-pressed={interactive ? isSelected : undefined}
      data-active={active || undefined}
      data-selected={isSelected || undefined}
      initial="idle"
      animate={active ? "active" : "idle"}
      className={cn(
        "relative inline-block select-none outline-none [--hs-c:var(--hs-color,#2563eb)]",
        "focus-visible:outline-2 focus-visible:outline-offset-[22px] focus-visible:outline-dashed focus-visible:outline-(--hs-c)",
        interactive && "cursor-pointer",
        className
      )}
      onPointerEnter={(e) => {
        onPointerEnter?.(e)
        if (e.pointerType === "touch") return
        clearTimeout(timer.current)
        setHovered(true)
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e)
        if (e.pointerType === "touch") return
        // A short delay stops flicker at the edge.
        timer.current = setTimeout(() => setHovered(false), 140)
      }}
      onFocus={(e) => {
        onFocus?.(e)
        setFocused(e.target.matches(":focus-visible"))
      }}
      onBlur={(e) => {
        onBlur?.(e)
        setFocused(false)
      }}
      onClick={(e) => {
        onClick?.(e)
        const control = (e.target as Element).closest(INTERACTIVE)
        if (e.defaultPrevented || (control && e.currentTarget.contains(control))) return
        toggle()
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (e.target !== e.currentTarget || e.repeat) return
        if (e.key !== "Enter" && e.key !== " ") return
        e.preventDefault()
        toggle()
      }}
      {...props}
    >
      {children}

      <span aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.span
          className="absolute inset-0 bg-(--hs-c)"
          initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.08 }}
          animate={{
            clipPath: active ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
            opacity: isSelected ? 0.16 : 0.08,
          }}
          transition={t({ duration: EDGE * 4, ease: SWEEP })}
        />

        {EDGES.map((edge, i) => (
          <motion.span
            key={i}
            className={cn("absolute", edge.className)}
            initial={{ [edge.axis]: 0 }}
            animate={{ [edge.axis]: active ? 1 : 0 }}
            transition={t({ duration: EDGE, delay: i * EDGE, ease: "linear" })}
          />
        ))}

        {showHandles &&
          JOINTS.map((position, i) => (
            <motion.span
              key={position}
              className={cn(
                "absolute size-3.5 bg-(--hs-c) shadow-[0_0_0_2.5px_var(--hs-bg,var(--background,#fff))]",
                position
              )}
              initial={{ scale: 0 }}
              animate={{ scale: active ? 1 : 0 }}
              transition={t({ duration: 0.3, delay: i * EDGE, ease: POP })}
            />
          ))}

        {showSize && (
          <motion.span
            className="absolute left-1/2 top-[calc(100%+14px)] whitespace-nowrap rounded-md bg-(--hs-c) px-2 py-1.5 text-xs font-bold leading-none tracking-normal text-white tabular-nums"
            style={{ x: "-50%" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: active ? 1 : 0 }}
            transition={t({ duration: 0.2, delay: EDGE })}
          >
            {size.width} × {size.height}
          </motion.span>
        )}

        {showCursor && (
          <motion.svg
            viewBox="0 0 24 24"
            className="absolute left-full top-full size-8 fill-(--hs-c) drop-shadow-md"
            initial={{ opacity: 0, x: 24, y: 20 }}
            animate={{ opacity: active ? 1 : 0, x: active ? 0 : 24, y: active ? 0 : 20 }}
            transition={t({ duration: 0.65, ease: GLIDE, opacity: { duration: 0.25 } })}
          >
            <path
              className="stroke-(--hs-bg,var(--background,#fff))"
              strokeWidth={1.5}
              strokeLinejoin="round"
              d="M3 2C10 4.5 17 7.5 22 11C17.5 11.5 14.5 12 13.5 13C12.5 14 11.5 17 10.5 22C7.5 16 4.5 9 3 2Z"
            />
            <path
              className="fill-white/35"
              d="M3 2L13.5 13C12.5 14 11.5 17 10.5 22C7.5 16 4.5 9 3 2Z"
            />
          </motion.svg>
        )}
      </span>
    </motion.div>
  )
}

export default HoverSelect
