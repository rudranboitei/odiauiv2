"use client"

import { useEffect, useId, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import type { IconType } from "react-icons"
import { FiArrowDown, FiArrowUp, FiMoon, FiRotateCcw, FiRotateCw, FiSliders, FiStar, FiSun, FiUnderline, FiX, FiZap } from "react-icons/fi"
import { TextRevealScroll, type RevealEffect } from "@/registry/odiaui/components/text-reveal-scroll"

const sections: { effect: RevealEffect; inverted?: boolean; className: string; text: string }[] = [
  { effect: "rise", className: "max-w-5xl text-[clamp(2rem,7vw,6.5rem)] font-extrabold leading-[1.08] tracking-tight", text: "Your words come alive as you scroll. Your type stays exactly as you designed it." },
  { effect: "rotate", inverted: true, className: "max-w-4xl text-center font-serif text-[clamp(2rem,6vw,5rem)] italic leading-tight", text: "Good motion never asks for attention. It quietly shows you where to look next." },
  { effect: "underline", className: "max-w-3xl text-[clamp(1.4rem,4vw,3.2rem)] font-medium leading-snug", text: "Tell a product story one idea at a time. Readers set the pace, and the important part stays with them." },
  { effect: "drop", inverted: true, className: "max-w-5xl text-center text-[clamp(3rem,13vw,11rem)] font-black leading-none tracking-tighter", text: "Less noise. More meaning." },
]

const compactEffects: RevealEffect[] = ["rise", "drop", "rotate", "underline"]

const defaults = { muted: 0.2, wave: 4, smoothness: 120 }
const sliders = [
  { key: "muted", label: "Muted", min: 0.1, max: 0.6, step: 0.05 },
  { key: "wave", label: "Wave", min: 2, max: 8, step: 1 },
  { key: "smoothness", label: "Smooth", min: 40, max: 240, step: 10 },
] as const

// Weighted mouse-wheel scrolling, for this demo page only
function useWheelGlide(enabled: boolean) {
  useEffect(() => {
    if (!enabled || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let goal = 0, pos = 0, frame = 0
    const stop = () => { cancelAnimationFrame(frame); frame = 0 }
    const step = () => {
      if (Math.abs(scrollY - pos) > 3) return stop()
      pos += (goal - pos) * 0.07
      if (Math.abs(goal - pos) < 0.5) pos = goal
      window.scrollTo(0, pos)
      frame = pos === goal ? 0 : requestAnimationFrame(step)
    }
    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey) return
      e.preventDefault()
      if (!frame) goal = pos = scrollY
      const unit = e.deltaMode === 1 ? 32 : 1
      goal = Math.min(document.documentElement.scrollHeight - innerHeight, Math.max(0, goal + e.deltaY * unit))
      if (!frame) frame = requestAnimationFrame(step)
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

function Control({ icon: Icon, label, active = false, dark, onClick }: { icon: IconType; label: string; active?: boolean; dark: boolean; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      aria-pressed={active}
      className={`flex min-w-13 cursor-pointer flex-col items-center gap-1 rounded-full px-2 py-2 text-[10px] font-medium transition-colors ${
        active ? (dark ? "bg-white text-black" : "bg-black text-white") : "hover:bg-neutral-500/15"
      }`}
    >
      <Icon className="size-4.5" aria-hidden />
      {label}
    </motion.button>
  )
}

export function TextRevealDemo() {
  const [effect, setEffect] = useState<RevealEffect>("rise")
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
            className={`relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium capitalize ${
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
  const [adjust, setAdjust] = useState(false)
  const [glide, setGlide] = useState(false)
  const [dark, setDark] = useState(false)
  useWheelGlide(glide)

  const surface = dark ? "bg-neutral-900 text-white border-white/10" : "bg-white text-black border-black/10"
  const effects = [
    ["auto", "Auto", FiStar], ["rise", "Rise", FiArrowUp], ["drop", "Drop", FiArrowDown],
    ["rotate", "Rotate", FiRotateCw], ["underline", "Line", FiUnderline],
  ] as const

  const reset = () => {
    setEffect("auto"); setValues(defaults); setGlide(false); setDark(false); setAdjust(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <main>
      {sections.map((s) => (
        <section key={s.text} className={dark !== Boolean(s.inverted) ? "bg-neutral-950 text-white" : "bg-neutral-100 text-black"}>
          <TextRevealScroll {...values} effect={effect === "auto" ? s.effect : effect} className={s.className}>
            <p>{s.text}</p>
          </TextRevealScroll>
        </section>
      ))}

      <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-50 flex w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 flex-col items-center gap-2">
        <AnimatePresence>
          {open && adjust && (
            <motion.div key="sliders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className={`grid w-64 gap-3 rounded-3xl border p-4 text-xs shadow-xl ${surface}`}>
              {sliders.map(({ key, label, ...range }) => (
                <label key={key} className="grid grid-cols-[3.5rem_1fr_2rem] items-center gap-2">
                  {label}
                  <input type="range" {...range} value={values[key]} onChange={(e) => setValues((v) => ({ ...v, [key]: Number(e.target.value) }))} className={dark ? "accent-white" : "accent-black"} />
                  <output className="text-right tabular-nums">{values[key]}</output>
                </label>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div layout className={`flex flex-wrap justify-center gap-1 rounded-4xl border p-1.5 shadow-xl ${surface}`}>
          {open ? (
            <>
              {effects.map(([value, label, icon]) => (
                <Control key={value} icon={icon} label={label} dark={dark} active={effect === value} onClick={() => setEffect(value)} />
              ))}
              <Control icon={FiSliders} label="Adjust" dark={dark} active={adjust} onClick={() => setAdjust(!adjust)} />
              <Control icon={FiZap} label="Glide" dark={dark} active={glide} onClick={() => setGlide(!glide)} />
              <Control icon={dark ? FiSun : FiMoon} label="Theme" dark={dark} onClick={() => setDark(!dark)} />
              <Control icon={FiRotateCcw} label="Reset" dark={dark} onClick={reset} />
              <Control icon={FiX} label="Close" dark={dark} onClick={() => setOpen(false)} />
            </>
          ) : (
            <Control icon={FiSliders} label="Controls" dark={dark} onClick={() => setOpen(true)} />
          )}
        </motion.div>
      </div>
    </main>
  )
}
