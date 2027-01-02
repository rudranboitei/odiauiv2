"use client"

import { cloneElement, Fragment, isValidElement, useRef, type ReactNode } from "react"
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"

export type RevealEffect = "rise" | "drop" | "rotate" | "underline"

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
  pin: boolean
}

function Word({ text, index, progress, total, effect, muted, wave, pin }: Settings & { text: string; index: number }) {
  const amount = useTransform(progress, (p) => {
    const head = Math.min(1, p / (pin ? 0.85 : 1)) * (total.words + wave - 1)
    const t = Math.min(1, Math.max(0, (head - index) / wave))
    return t * t * (3 - 2 * t)
  })
  const opacity = useTransform(amount, (a) => muted + (1 - muted) * a)
  const y = useTransform(amount, (a) =>
    effect === "underline" ? "0em" : `${(effect === "drop" ? -0.35 : 0.35) * (1 - a)}em`
  )
  const rotate = useTransform(amount, (a) => (effect === "rotate" ? 10 * (1 - a) : 0))
  const backgroundSize = useTransform(amount, (a) => `${a * 100}% 0.06em`)
  const underline = effect === "underline"

  return (
    <motion.span
      className={`inline-block ${underline ? "bg-linear-to-r from-current to-current bg-left-bottom bg-no-repeat" : ""}`}
      style={{ opacity, y, rotate, backgroundSize: underline ? backgroundSize : undefined }}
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

function Animated({ children, effect = "rise", muted = 0.2, wave = 4, smoothness = 120, pin = true, className = "" }: TextRevealScrollProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: pin ? ["start start", "end end"] : ["start 0.85", "end 0.45"],
  })
  const speed = 1000 / limit(smoothness, 40, 240, 120)
  const progress = useSpring(scrollYProgress, { stiffness: speed * speed, damping: 2 * speed, restDelta: 0.001 })

  const total = { words: 0 }
  const settings: Settings = {
    progress, total, effect, pin,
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
      <div className="sticky top-0 flex h-svh items-center justify-center px-[7vw]">
        <div className={className}>{content}</div>
      </div>
    </div>
  )
}

export function TextRevealScroll(props: TextRevealScrollProps) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={`px-[7vw] py-24 ${props.className ?? ""}`}>{props.children}</div>
  return <Animated {...props} />
}

export default TextRevealScroll
