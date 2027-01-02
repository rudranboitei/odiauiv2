"use client"

import { cloneElement, Fragment, isValidElement, useRef, type ReactNode } from "react"
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react"

export type RevealEffect = "fade" | "rise" | "drop" | "rotate" | "underline"

export interface TextRevealScrollProps {
  children: ReactNode
  effect?: RevealEffect
  /** Opacity of unread words, 0.1 to 0.6 */
  muted?: number
  /** Words in transition at once, 2 to 8 */
  wave?: number
  /** Easing time in ms, 40 to 240 */
  smoothness?: number
  /** Hold the text on screen while it reveals */
  pin?: boolean
  className?: string
}

const limit = (v: number, min: number, max: number, fallback: number) =>
  Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback

type Settings = {
  progress: MotionValue<number>
  total: { words: number }
  effect: RevealEffect
  muted: number
  wave: number
}

function Word({ text, index, progress, total, effect, muted, wave }: Settings & { text: string; index: number }) {
  const amount = useTransform(progress, (p) => {
    const head = p * (total.words + wave - 1)
    const t = Math.min(1, Math.max(0, (head - index) / wave))
    return t * t * (3 - 2 * t)
  })
  const opacity = useTransform(amount, (a) => muted + (1 - muted) * a)
  const y = useTransform(amount, (a) =>
    `${({ rise: 0.12, drop: -0.12, rotate: 0.08, fade: 0, underline: 0 })[effect] * (1 - a)}em`
  )
  const rotate = useTransform(amount, (a) => (effect === "rotate" ? 4 * (1 - a) : 0))
  const backgroundSize = useTransform(amount, (a) => `${a * 100}% 0.06em`)
  const underline = effect === "underline"

  return (
    <motion.span
      className="inline-block"
      style={{
        opacity, y, rotate, backgroundSize: underline ? backgroundSize : undefined,
        backgroundImage: underline ? "linear-gradient(currentColor, currentColor)" : undefined,
        backgroundPosition: "0 100%",
        backgroundRepeat: "no-repeat",
      }}
    >
      {text}
    </motion.span>
  )
}

// Splits text into words while keeping your own elements and their classes
function split(node: ReactNode, word: (text: string) => ReactNode): ReactNode {
  if (typeof node === "string" || typeof node === "number")
    return String(node).split(/(\s+)/).map((part) => (part.trim() ? word(part) : part))
  if (Array.isArray(node))
    return node.map((child, i) => <Fragment key={i}>{split(child, word)}</Fragment>)
  if (isValidElement<{ children?: ReactNode }>(node) && node.props.children != null)
    return cloneElement(node, undefined, split(node.props.children, word))
  return node
}

function Animated({ children, effect = "fade", muted = 0.2, wave = 4, smoothness = 120, pin = true, className = "" }: TextRevealScrollProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: pin ? ["start start", "end end"] : ["start 0.85", "end 0.45"],
  })
  // Same easing as the artifact: progress closes the gap exponentially
  const tau = limit(smoothness, 40, 240, 120)
  const progress = useMotionValue(0)
  useAnimationFrame((_, delta) => {
    const target = Math.min(1, Math.max(0, scrollYProgress.get() / (pin ? 0.85 : 1)))
    const now = progress.get()
    if (now === target) return
    const next = now + (target - now) * (1 - Math.exp(-delta / tau))
    progress.set(Math.abs(target - next) < 0.001 ? target : next)
  })

  const total = { words: 0 }
  const settings: Settings = {
    progress, total, effect,
    muted: limit(muted, 0.1, 0.6, 0.2),
    wave: limit(wave, 2, 8, 4),
  }
  const content = split(children, (text) => {
    const index = total.words++
    return <Word key={index} text={text} index={index} {...settings} />
  })

  if (!pin) return <div ref={ref} className={className}>{content}</div>

  return (
    <div ref={ref} className="h-[200vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-[7vw] pb-20">
        <div className={`w-full max-w-[1100px] wrap-anywhere ${className}`}>{content}</div>
      </div>
    </div>
  )
}

export function TextRevealScroll(props: TextRevealScrollProps) {
  const reduced = useReducedMotion()
  if (reduced) return (
    <div className="flex min-h-screen items-center justify-center px-[7vw] py-20">
      <div className={`w-full max-w-[1100px] ${props.className ?? ""}`}>{props.children}</div>
    </div>
  )
  return <Animated {...props} />
}

export default TextRevealScroll
