"use client"

import * as React from "react"
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"

import { cn } from "@/lib/utils"

export type DockSection = { id: string; title: string }

export interface SegmentDockProps {
  /** Headings in document order. `id` must match an element id. */
  sections: DockSection[]
  /** Label for the content above the first heading. Pass `false` to omit. */
  introLabel?: string | false
  /** Scrolling element. Defaults to the window. Render the dock outside it. */
  containerRef?: React.RefObject<HTMLElement | null>
  /** Pixels scrolled before the dock appears. */
  showAfter?: number
  /** Space left above a heading after jumping to it (sticky header height). */
  scrollOffset?: number
  /** Visual style. "dark" is the default. */
  variant?: "dark" | "light"
  className?: string
}

type Item = { id: string | null; title: string; start: number; end: number; top: number }

const INTRO: string = "Intro"
const SPRING = { type: "spring", stiffness: 420, damping: 38, mass: 0.8 } as const
const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n))
const ratio = (y: number, item: Item) => clamp((y - item.start) / Math.max(1, item.end - item.start))

function useSections(
  sections: DockSection[],
  introLabel: string | false,
  containerRef?: React.RefObject<HTMLElement | null>,
) {
  const [items, setItems] = React.useState<Item[]>([])
  // Stable key so an inline `sections={[...]}` does not re-subscribe every render.
  const key = JSON.stringify(sections.map((s) => [s.id, s.title]))

  React.useEffect(() => {
    const container = containerRef?.current
    const root = container ?? document.body
    let frame = 0

    const measure = () => {
      frame = 0
      const scroller = container ?? document.documentElement
      const view = container ? container.clientHeight : window.innerHeight
      const max = Math.max(0, scroller.scrollHeight - view)
      const y = container ? container.scrollTop : window.scrollY
      const origin = container ? container.getBoundingClientRect().top + container.clientTop : 0

      const found: { id: string | null; title: string; top: number }[] = []
      for (const [id, title] of JSON.parse(key) as [string, string][]) {
        const el = document.getElementById(id)
        if (el) found.push({ id, title, top: el.getBoundingClientRect().top - origin + y })
      }
      if (introLabel !== false && found.length) {
        found.unshift({ id: null, title: introLabel, top: 0 })
      }

      // A section starts when its heading crosses 35% of the viewport. Trailing
      // short sections are compressed so every one of them stays reachable.
      const step = Math.min(view * 0.15, max / Math.max(1, found.length))
      const starts = found.map((s, i) =>
        i === 0 ? 0 : clamp(s.top - view * 0.35, 0, max - (found.length - i) * step),
      )
      for (let i = 1; i < starts.length; i++) starts[i] = Math.max(starts[i], starts[i - 1])

      const next = found.map((s, i) => ({ ...s, start: starts[i], end: starts[i + 1] ?? max }))
      setItems((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    const resize = new ResizeObserver(schedule)
    const observe = () => {
      resize.observe(root)
      Array.from(root.children).forEach((child) => resize.observe(child))
    }
    const mutation = new MutationObserver(() => {
      observe()
      schedule()
    })

    observe()
    mutation.observe(root, { childList: true, subtree: true })
    window.addEventListener("resize", schedule)
    schedule()

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      mutation.disconnect()
      window.removeEventListener("resize", schedule)
    }
  }, [key, introLabel, containerRef])

  return items
}

function Fill({ progress, item, className, trackClassName }: { progress: MotionValue<number>; item: Item; className?: string; trackClassName?: string }) {
  const scaleX = useTransform(progress, (y) => ratio(y, item))
  return (
    <span className={cn("block overflow-hidden rounded-full", trackClassName ?? "bg-white/15", className)}>
      <motion.span
        className="block size-full origin-left bg-(--dock-accent,#c8f542)"
        style={{ scaleX }}
      />
    </span>
  )
}

function RowPercent({ progress, item }: { progress: MotionValue<number>; item: Item }) {
  const text = useTransform(progress, (y) => `${Math.round(ratio(y, item) * 100)}%`)
  return <motion.span className="text-[13px] tabular-nums opacity-50">{text}</motion.span>
}

function Percent({ value, reduced }: { value: number; reduced: boolean }) {
  const digits = String(value).split("")
  return (
    <span aria-hidden className="flex min-w-[2.6em] justify-end text-sm font-semibold tabular-nums">
      {digits.map((digit, i) => (
        // Keyed from the right so the ones column stays the ones column.
        <span key={digits.length - i} className="h-[1.3em] w-[0.62em] overflow-hidden leading-[1.3em]">
          <motion.span
            className="flex flex-col"
            initial={false}
            animate={{ y: `${Number(digit) * -10}%` }}
            transition={reduced ? { duration: 0 } : SPRING}
          >
            {Array.from({ length: 10 }, (_, n) => (
              <span key={n} className="block h-[1.3em] text-center">{n}</span>
            ))}
          </motion.span>
        </span>
      ))}
      <span className="ml-px leading-[1.3em] opacity-50">%</span>
    </span>
  )
}

export function SegmentDock({
  sections,
  introLabel = INTRO,
  containerRef,
  showAfter = 40,
  scrollOffset = 40,
  variant = "dark",
  className,
}: SegmentDockProps) {
  const reduced = useReducedMotion() ?? false
  const items = useSections(sections, introLabel, containerRef)
  const { scrollY } = useScroll(containerRef ? { container: containerRef } : undefined)
  const smooth = useSpring(scrollY, { stiffness: 380, damping: 45, mass: 0.35, restDelta: 0.5 })
  const progress = reduced ? scrollY : smooth

  const [state, setState] = React.useState({ active: 0, percent: 0, visible: false })
  const [open, setOpen] = React.useState(false)
  const rootRef = React.useRef<HTMLElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const panelId = React.useId()
  const [list, setList] = React.useState<HTMLUListElement | null>(null)
  const listRef = React.useCallback((node: HTMLUListElement | null) => setList(node), [])
  const [panelHeight, setPanelHeight] = React.useState(0)

  React.useEffect(() => {
    if (!list) return
    const observer = new ResizeObserver(() => setPanelHeight(list.offsetHeight))
    observer.observe(list)
    return () => observer.disconnect()
  }, [list])

  const sync = React.useCallback(
    (y: number) => {
      const max = items.at(-1)?.end ?? 0
      let active = 0
      items.forEach((item, i) => {
        if (y >= item.start - 1) active = i
      })
      const percent = max ? Math.round(clamp(y / max) * 100) : 0
      const visible = max > 0 && y >= showAfter
      setState((s) =>
        s.active === active && s.percent === percent && s.visible === visible
          ? s
          : { active, percent, visible },
      )
      if (!visible) setOpen(false)
    },
    [items, showAfter],
  )

  useMotionValueEvent(scrollY, "change", sync)
  React.useEffect(() => sync(scrollY.get()), [sync, scrollY])

  React.useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      if (rootRef.current?.contains(document.activeElement)) triggerRef.current?.focus()
      setOpen(false)
    }
    document.addEventListener("pointerdown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const jump = (item: Item) => {
    const target = item.id
      ? Math.max(item.start, Math.min(item.top - scrollOffset, item.end - 2))
      : 0
    setOpen(false)
    const el = item.id ? document.getElementById(item.id) : null
    if (el) {
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1")
      el.focus({ preventScroll: true })
    } else {
      triggerRef.current?.focus({ preventScroll: true })
    }
    ;(containerRef?.current ?? window).scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" })
  }

  const current = items[state.active] ?? items[0]
  if (!current) return null
  const tone =
    variant === "light"
      ? { shell: "bg-white text-neutral-900 shadow-lg ring-1 ring-black/10", track: "bg-black/10", hover: "hover:bg-black/5" }
      : { shell: "bg-neutral-950 text-neutral-100 shadow-2xl ring-1 ring-white/10", track: "bg-white/15", hover: "hover:bg-white/7" }

  return (
    <motion.nav
      ref={rootRef}
      aria-label="Reading progress"
      inert={!state.visible}
      initial={false}
      animate={{ y: state.visible ? "0%" : "160%", opacity: state.visible ? 1 : 0 }}
      transition={reduced ? { duration: 0 } : SPRING}
      className={cn(
        "fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom,0px)+1rem)] z-50 mx-auto",
        "w-[min(23rem,calc(100vw-1.75rem))] overflow-hidden rounded-[1.625rem]",
        tone.shell,
        className,
      )}
    >
      {/* Numeric height, never "auto": Motion measures "auto" by restoring the
          scroll position, which would cancel an in-flight smooth scroll. */}
      <motion.div
        id={panelId}
        inert={!open}
        initial={false}
        animate={{ height: open ? panelHeight : 0, opacity: open ? 1 : 0 }}
        transition={reduced ? { duration: 0 } : SPRING}
        className="overflow-hidden"
      >
            <ul ref={listRef} className="max-h-[min(24rem,60dvh)] overflow-y-auto overscroll-contain p-2 pb-0.5">
              {items.map((item, i) => (
                <li key={item.id ?? "intro"}>
                  <button
                    type="button"
                    onClick={() => jump(item)}
                    aria-current={i === state.active ? "location" : undefined}
                    className={cn("grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] gap-x-2.5 gap-y-1.5 rounded-2xl px-3 py-2.5 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-(--dock-accent,#c8f542) focus-visible:ring-inset", tone.hover)}
                  >
                    <span className={cn("truncate", i === state.active && "text-(--dock-accent,#c8f542)")}>
                      {item.title}
                    </span>
                    <RowPercent progress={progress} item={item} />
                    <Fill progress={progress} item={item} className="col-span-2 h-[3px]" trackClassName={tone.track} />
                  </button>
                </li>
              ))}
            </ul>
      </motion.div>

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${current.title}, ${state.percent}% read. Sections`}
        className="flex h-13 w-full cursor-pointer items-center gap-3 rounded-[1.625rem] pr-4 pl-4.5 outline-none focus-visible:ring-2 focus-visible:ring-(--dock-accent,#c8f542) focus-visible:ring-inset"
      >
        <span className="w-24 shrink-0 text-left text-sm font-semibold">
          <motion.span
            key={state.active}
            className="block truncate"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING}
          >
            {current.title}
          </motion.span>
        </span>
        <span aria-hidden className="flex min-w-0 flex-1 gap-[3px]">
          {items.map((item) => (
            <Fill key={item.id ?? "intro"} progress={progress} item={item} className="h-[5px] min-w-0 flex-1" trackClassName={tone.track} />
          ))}
        </span>
        <Percent value={state.percent} reduced={reduced} />
        <motion.svg
          aria-hidden
          viewBox="0 0 12 12"
          className="size-3 shrink-0 opacity-50"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={{ rotate: open ? 180 : 0 }}
          transition={reduced ? { duration: 0 } : SPRING}
        >
          <path d="M2 8l4-4 4 4" />
        </motion.svg>
      </button>
    </motion.nav>
  )
}

export default SegmentDock;
