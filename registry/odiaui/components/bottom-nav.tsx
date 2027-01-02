"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ComponentType, type KeyboardEvent } from "react"
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react"

export interface BottomNavItem {
  id: string
  label: string
  icon: ComponentType<{ className?: string }>
  /** "#section-id" also follows the page scroll */
  href?: string
}

export interface BottomNavProps {
  items: BottomNavItem[]
  value?: string
  onChange?: (id: string) => void
  /** 1 is normal, 1.5 is faster */
  speed?: number
  className?: string
}

const GAP = 4
const PAD = 8

export function BottomNav({ items, value, onChange, speed = 1, className = "" }: BottomNavProps) {
  const [own, setOwn] = useState(items[0]?.id)
  const active = Math.max(0, items.findIndex((i) => i.id === (value ?? own)))
  const reduced = useReducedMotion()
  const [size, setSize] = useState(48)
  const [widths, setWidths] = useState<number[]>([])
  const refs = useRef<(HTMLAnchorElement | null)[]>([])
  const previous = useRef(active)
  const [stream, setStream] = useState<{ key: number; from: number; to: number }>()
  const lock = useRef<string | null>(null)
  const duration = (reduced ? 0 : 0.65) / speed

  useLayoutEffect(() => {
    const measure = () => {
      const s = innerWidth < 380 ? 44 : 48
      setSize(s)
      const room = innerWidth - 24 - PAD * 2 - (items.length - 1) * (s + GAP)
      setWidths(refs.current.map((el) => Math.max(s, Math.min(room, s + (el?.querySelector("[data-label]")?.scrollWidth ?? 0) + 8))))
    }
    measure()
    document.fonts?.ready.then(measure)
    addEventListener("resize", measure)
    return () => removeEventListener("resize", measure)
  }, [items])

  useEffect(() => {
    const from = previous.current
    previous.current = active
    if (from !== active) setStream((s) => ({ key: (s?.key ?? 0) + 1, from, to: active }))
  }, [active])

  const select = useCallback((id: string) => { setOwn(id); onChange?.(id) }, [onChange])

  // Follow "#section" links. A click locks the spy until its section arrives,
  // so the water does not visit every section on the way.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const spy = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const item = e.isIntersecting && items.find((i) => i.href === `#${e.target.id}`)
        if (!item || (lock.current && lock.current !== item.id)) continue
        lock.current = null
        clearTimeout(timer)
        timer = setTimeout(() => select(item.id), 120)
      }
    }, { rootMargin: "-45% 0px -45% 0px" })
    items.forEach((i) => {
      const el = i.href?.startsWith("#") && document.getElementById(i.href.slice(1))
      if (el) spy.observe(el)
    })
    const unlock = () => { lock.current = null }
    addEventListener("wheel", unlock, { passive: true })
    addEventListener("touchstart", unlock, { passive: true })
    return () => {
      clearTimeout(timer)
      spy.disconnect()
      removeEventListener("wheel", unlock)
      removeEventListener("touchstart", unlock)
    }
  }, [items, select])

  const keys = (e: KeyboardEvent) => {
    const i = refs.current.indexOf(document.activeElement as HTMLAnchorElement)
    const n = items.length
    const to = ({ ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 } as Record<string, number>)[e.key]
    if (i < 0 || to === undefined) return
    e.preventDefault()
    refs.current[to]?.focus()
  }

  const center = (i: number, to: number) =>
    PAD + i * (size + GAP) + (i === to ? (widths[to] ?? size) : size) / 2 + (i > to ? (widths[to] ?? size) - size : 0)
  const a = stream ? center(stream.from, stream.to) : 0
  const b = stream ? center(stream.to, stream.to) : 0

  return (
    <nav
      aria-label="Primary"
      onKeyDown={keys}
      className={`fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-50 flex w-max -translate-x-1/2 gap-1 rounded-full border border-black/5 bg-(--nav-bg,#fff) p-2 text-(--nav-fg,#0a0a0a) shadow-[0_8px_32px_#0000001f] ${className}`}
    >
      {stream && duration > 0 && (
        <motion.span
          key={stream.key}
          aria-hidden
          className="pointer-events-none absolute bottom-2 h-1.5 rounded-full bg-(--nav-pill,#0a0a0a)"
          initial={{ left: a, width: 0 }}
          animate={{ left: [a, Math.min(a, b), b], width: [0, Math.abs(b - a), 0] }}
          transition={{ duration, times: [0, 0.45, 1], ease: "easeInOut" }}
        />
      )}
      {items.map((item, i) => (
        <Item
          key={item.id}
          item={item}
          active={i === active}
          width={i === active ? (widths[i] ?? size) : size}
          height={size}
          duration={duration}
          anchor={(el) => { refs.current[i] = el }}
          onClick={() => { lock.current = item.id; select(item.id) }}
        />
      ))}
    </nav>
  )
}

function Item({ item, active, width, height, duration, anchor, onClick }: {
  item: BottomNavItem; active: boolean; width: number; height: number; duration: number
  anchor: (el: HTMLAnchorElement | null) => void; onClick: () => void
}) {
  // Water level from 0 to 1. It always continues from where it is, so fast clicks never jump.
  const level = useMotionValue(active ? 1 : 0)
  useEffect(() => {
    const run = animate(level, active ? 1 : 0, { duration: duration * 0.8, delay: active ? duration * 0.2 : 0, ease: "easeInOut" })
    return () => run.stop()
  }, [active, duration, level])

  const clipPath = useTransform(level, (l) => {
    const y = (1 - l) * 100
    const wave = Math.sin(Math.PI * l) * Math.cos(l * Math.PI * 5) * 14
    return l >= 0.999 ? "inset(0%)" : `polygon(0% 100%, 0% ${y}%, 25% ${y - wave}%, 50% ${y}%, 75% ${y + wave}%, 100% ${y}%, 100% 100%)`
  })
  const Icon = item.icon
  const face = (
    <>
      <span className="grid aspect-square h-full shrink-0 place-items-center"><Icon className="size-5" /></span>
      <span data-label className={`self-center whitespace-nowrap pr-2 text-sm font-medium transition-opacity ${active ? "opacity-100" : "opacity-0"}`}>{item.label}</span>
    </>
  )

  return (
    <motion.a
      ref={anchor}
      href={item.href ?? `#${item.id}`}
      onClick={(e) => { if (!item.href) e.preventDefault(); onClick() }}
      aria-label={item.label}
      aria-current={active ? "page" : undefined}
      initial={false}
      animate={{ width }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
      style={{ height }}
      className="relative flex overflow-hidden rounded-full outline-offset-[-2px] transition-colors hover:bg-neutral-500/10 focus-visible:outline-2 focus-visible:outline-blue-500"
    >
      <span aria-hidden className="absolute inset-0 flex">{face}</span>
      <motion.span aria-hidden style={{ clipPath }} className="absolute inset-0 flex bg-(--nav-pill,#0a0a0a) text-(--nav-on,#fff)">{face}</motion.span>
    </motion.a>
  )
}

export default BottomNav
