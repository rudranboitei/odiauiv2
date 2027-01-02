"use client"

import { useEffect, useId, useState, type CSSProperties, type ReactNode } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import type { IconType } from "react-icons"
import { FiActivity, FiArrowDown, FiArrowUp, FiDroplet, FiEye, FiMoon, FiRotateCcw, FiRotateCw, FiSliders, FiStar, FiSun, FiUnderline, FiWind, FiX, FiZap } from "react-icons/fi"
import { TextRevealScroll, type RevealEffect } from "@/registry/odiaui/components/text-reveal-scroll"

const sections: { effect: RevealEffect; inverted?: boolean; className: string; content: ReactNode }[] = [
  {
    effect: "fade",
    className: "text-[clamp(32px,min(7vw,10vh),104px)] font-extrabold leading-[1.08] tracking-[-0.035em]",
    content: <>Your words come alive <strong>as you scroll</strong>. Your type stays exactly as you designed it.</>,
  },
  {
    effect: "fade",
    inverted: true,
    className: "text-center font-[Georgia,serif] text-[clamp(32px,min(7vw,10vh),104px)] italic leading-[1.08] tracking-[-0.035em]",
    content: "“Good motion never asks for attention. It quietly shows you where to look next.”",
  },
  {
    effect: "underline",
    className: "text-[clamp(22px,min(4vw,5.5vh),56px)] font-medium leading-[1.35] tracking-[-0.02em] max-[600px]:text-[clamp(20px,min(6vw,3.6vh),30px)]",
    content: <>Tell a product story one idea at a time. Readers set the pace, the line follows their eyes, and <strong className="font-extrabold">the important part stays with them</strong> long after they scroll past.</>,
  },
  {
    effect: "fade",
    inverted: true,
    className: "text-center text-[clamp(52px,min(13vw,22vh),200px)] font-extrabold leading-[0.95] tracking-[-0.05em] max-[600px]:text-[clamp(44px,16vw,80px)]",
    content: "Less noise. More meaning.",
  },
]

const compactEffects: RevealEffect[] = ["fade", "rise", "drop", "rotate", "underline"]

const defaults = { muted: 0.2, wave: 4, smoothness: 120 }
const sliders = [
  { key: "muted", label: "Muted", icon: FiDroplet, FiEye, min: 0.1, max: 0.6, step: 0.05 },
  { key: "wave", label: "Wave", icon: FiActivity, min: 2, max: 8, step: 1 },
  { key: "smoothness", label: "Smooth", icon: FiWind, min: 40, max: 240, step: 10 },
] as const

// Weighted mouse-wheel scrolling, for this demo page only
function useWheelGlide(enabled: boolean) {
  useEffect(() => {
    if (!enabled || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let goal = 0, pos = 0, frame = 0, before = 0
    const stop = () => { cancelAnimationFrame(frame); frame = 0 }
    const step = (time: number) => {
      if (Math.abs(scrollY - pos) > 3) return stop()
      pos += (goal - pos) * (1 - Math.exp(-Math.max(0, time - before) / 280))
      before = time
      if (Math.abs(goal - pos) < 0.5) pos = goal
      window.scrollTo(0, pos)
      frame = pos === goal ? 0 : requestAnimationFrame(step)
    }
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey) return stop()
      for (let el = e.target as HTMLElement | null; el && el !== document.body && el !== document.documentElement; el = el.parentElement)
        if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) return stop()
      e.preventDefault()
      if (!frame) goal = pos = scrollY
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1
      goal = Math.min(document.documentElement.scrollHeight - innerHeight, Math.max(0, goal + e.deltaY * unit))
      if (!frame) { before = performance.now(); frame = requestAnimationFrame(step) }
    }
    addEventListener("wheel", wheel, { passive: false })
    addEventListener("keydown", stop)
    addEventListener("pointerdown", stop)
    return () => {
      stop()
      removeEventListener("wheel", wheel)
      removeEventListener("keydown", stop)
      removeEventListener("pointerdown", stop)
    }
  }, [enabled])
}

function Pill({ icon: Icon, label, active, tinted, className = "", onClick }: { icon: IconType; label: string; active?: boolean; tinted?: boolean; className?: string; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      aria-pressed={active}
      className={`flex h-[34px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 transition-colors ${
        active ? "bg-(--fg) text-(--card)" : `hover:bg-neutral-500/15 ${tinted ? "bg-neutral-500/10" : ""}`
      } ${className}`}
    >
      <Icon className="size-[15px] shrink-0" aria-hidden />
      {label}
    </motion.button>
  )
}

export function TextRevealDemo() {
  const [effect, setEffect] = useState<RevealEffect>("fade")
  const pillId = useId()

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-5 rounded-2xl bg-neutral-100 px-6 py-10 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-100">
      <TextRevealScroll
        effect={effect}
        pin={false}
        className="max-w-xl text-center text-[clamp(1.5rem,4.5vw,2.5rem)] font-semibold leading-tight tracking-tight"
      >
        <p>Your words come alive as you scroll.</p>
      </TextRevealScroll>
      <nav aria-label="Reveal effect" className="flex flex-wrap justify-center gap-1 rounded-full bg-neutral-950 p-1.5 dark:bg-white">
        {compactEffects.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={effect === option}
            onClick={() => setEffect(option)}
            className={`relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium capitalize ${
              effect === option ? "text-neutral-950 dark:text-white" : "text-white dark:text-neutral-950"
            }`}
          >
            {effect === option && (
              <motion.span
                layoutId={`text-reveal-pill-${pillId}`}
                className="absolute inset-0 rounded-full bg-white dark:bg-neutral-950"
              />
            )}
            <span className="relative">{option}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

export function TextRevealFullPreview() {
  const [effect, setEffect] = useState<RevealEffect | "auto">("auto")
  const [values, setValues] = useState(defaults)
  const [open, setOpen] = useState(false)
  const [glide, setGlide] = useState(false)
  const [dark, setDark] = useState(false)
  const reduced = useReducedMotion()
  useWheelGlide(glide)

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    addEventListener("keydown", key)
    return () => removeEventListener("keydown", key)
  }, [])

  const theme = (dark
    ? { "--bg": "#0a0a0a", "--fg": "#ffffff", "--card": "#1c1c1c" }
    : { "--bg": "#f4f4f4", "--fg": "#0a0a0a", "--card": "#ffffff" }) as CSSProperties
  const effects = [
    ["auto", "Auto", FiStar], ["fade", "Fade", FiEye], ["rise", "Rise", FiArrowUp], ["drop", "Drop", FiArrowDown],
    ["rotate", "Rotate", FiRotateCw], ["underline", "Underline", FiUnderline],
  ] as const
  const surface = "border border-neutral-500/20 bg-(--card) shadow-[0_8px_32px_#00000026]"
  const heading = "mx-2 mt-1 text-xs opacity-60"

  const reset = () => {
    setEffect("auto"); setValues(defaults); setGlide(false); setDark(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <main style={theme} className="bg-(--bg) font-['Bricolage_Grotesque',system-ui,sans-serif] text-(--fg)">
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,800&display=swap" />
      {sections.map((s, i) => (
        <section key={i} className={s.inverted ? "bg-(--fg) text-(--bg)" : "bg-(--bg) text-(--fg)"}>
          <TextRevealScroll {...values} effect={effect === "auto" ? s.effect : effect} className={s.className}>
            <p>{s.content}</p>
          </TextRevealScroll>
        </section>
      ))}

      <aside aria-label="Reveal controls" className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-50 flex w-max -translate-x-1/2 flex-col items-center gap-2 text-[13px] font-medium">
        <AnimatePresence>
          {open && (
            <motion.div id="reveal-panel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className={`grid max-h-[calc(100vh-90px)] w-[300px] max-w-[calc(100vw-2rem)] gap-2 overflow-auto rounded-3xl p-2 ${surface}`}>
              {!reduced && (
                <>
                  <p className={heading}>Word animation</p>
                  <div className="grid grid-cols-6 gap-1">
                    {effects.map(([value, label, icon]) => (
                      <Pill key={value} icon={icon} label={label} active={effect === value} className="col-span-2" onClick={() => setEffect(value)} />
                    ))}
                  </div>
                  <p className={heading}>Drag to fine tune</p>
                  {sliders.map(({ key, label, icon: Icon, ...range }) => (
                    <label key={key} className="relative h-9 overflow-hidden rounded-full bg-neutral-500/10 focus-within:outline-2 focus-within:outline-(--fg)">
                      <span className="absolute inset-y-0 left-0 rounded-full bg-(--fg)" style={{ width: `calc(36px + (100% - 36px) * ${(values[key] - range.min) / (range.max - range.min)})` }} />
                      <span className="pointer-events-none absolute inset-0 flex items-center justify-between px-3.5 text-white mix-blend-difference">
                        <span className="flex items-center gap-1.5"><Icon className="size-[15px]" aria-hidden />{label}</span>
                        <output>{key === "muted" ? `${Math.round(values[key] * 100)}%` : key === "smoothness" ? `${values[key]} ms` : values[key]}</output>
                      </span>
                      <input type="range" aria-label={label} {...range} value={values[key]} onChange={(e) => setValues((v) => ({ ...v, [key]: Number(e.target.value) }))} className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
                    </label>
                  ))}
                </>
              )}
              <div className="grid grid-cols-2 gap-1">
                {!reduced && <Pill icon={FiZap} label="Weighted scroll" active={glide} tinted className="col-span-2" onClick={() => setGlide(!glide)} />}
                <Pill icon={dark ? FiSun : FiMoon} label="Dark mode" active={dark} tinted onClick={() => setDark(!dark)} />
                <Pill icon={FiRotateCcw} label="Reset" tinted onClick={reset} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="reveal-panel" className={`flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 ${surface}`}>
          {open ? <FiX aria-hidden /> : <FiSliders aria-hidden />}
          {open ? "Close" : "Controls"}
        </button>
      </aside>
    </main>
  )
}
