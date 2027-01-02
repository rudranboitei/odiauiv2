"use client"

import * as React from "react"
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react"
import { parse } from "opentype.js"

import { cn } from "@/lib/utils"

export interface PenStroke {
  d: string
  /** Relative pen speed, 1 is normal */
  speed?: number
  /** Pen lift before this stroke, in path units */
  pause?: number
  width?: number
}

export interface SignatureArt {
  label: string
  viewBox: [number, number, number, number]
  /** Filled letter shapes */
  outline: string
  /** Pen route in writing order. It only reveals the outline. */
  strokes: PenStroke[]
  strokeTransform?: string
  strokeWidth: number
}

const EASE: [number, number, number, number] = [0.4, 0.1, 0.3, 1]
const FONT_SIZE = 1000

// Length of a path, used to keep the pen speed even.
function measure(d: string) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path")
  path.setAttribute("d", d)
  return path.getTotalLength()
}

// Any text in any TTF, OTF or WOFF font. The pen follows the edge of each letter.
async function fromFont(text: string, url: string, penWidth: number, signal: AbortSignal): Promise<SignatureArt> {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Font request failed: ${response.status}`)
  const font = parse(await response.arrayBuffer())
  const path = font.getPath(text, 0, 0, FONT_SIZE)
  const { x1, y1, x2, y2 } = path.getBoundingBox()
  const pad = penWidth
  const outline = path.toPathData(1)
  return {
    label: text,
    viewBox: [x1 - pad, y1 - pad, x2 - x1 + pad * 2, y2 - y1 + pad * 2],
    outline,
    strokes: outline.split(/(?=M)/).filter(Boolean).map((d) => ({ d })),
    strokeWidth: penWidth,
  }
}

function timeline(strokes: PenStroke[]) {
  let at = 0
  const spans = strokes.map((stroke) => {
    at += stroke.pause ?? 0
    const from = at
    at += measure(stroke.d) / (stroke.speed ?? 1)
    return { ...stroke, from, to: at }
  })
  return spans.map((s) => ({ ...s, from: s.from / at, to: s.to / at }))
}

function Stroke({ d, from, to, width, progress }: { d: string; from: number; to: number; width?: number; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [from, to], [0, 1])
  // Round caps leave a dot at zero length, so hide the stroke until it starts.
  const opacity = useTransform(progress, (p) => (p > from ? 1 : 0))
  return <motion.path d={d} strokeWidth={width} style={{ pathLength, opacity }} />
}

/** Pass either your own text with a font, or hand traced art. */
export type SignatureSource =
  | {
      text: string
      /** TTF, OTF or WOFF (not WOFF2) */
      fontUrl: string
      art?: never
    }
  | { art: SignatureArt; text?: never; fontUrl?: never }

export interface SignatureOptions {
  /** Seconds */
  duration?: number
  delay?: number
  /** Width of the reveal pen for your own text, on a 1000 unit em */
  penWidth?: number
  /** Optional motion value, 0 to 1, to sync other things with the pen */
  progress?: MotionValue<number>
  className?: string
  onComplete?: () => void
}

export type SignatureProps = SignatureSource & SignatureOptions

export function Signature({
  text,
  fontUrl,
  art,
  duration = 2.4,
  delay = 0.2,
  penWidth = 80,
  progress: external,
  className,
  onComplete,
}: SignatureProps) {
  const id = React.useId()
  const reduced = useReducedMotion()
  const internal = useMotionValue(0)
  const progress = external ?? internal
  const custom = Boolean(text && fontUrl)
  const [loaded, setLoaded] = React.useState<SignatureArt | null>(null)
  const [failed, setFailed] = React.useState(false)
  const current = custom ? loaded : (art ?? null)

  const done = React.useRef(onComplete)
  React.useEffect(() => {
    done.current = onComplete
  })

  React.useEffect(() => {
    if (!text || !fontUrl) return
    const controller = new AbortController()
    setLoaded(null)
    setFailed(false)
    fromFont(text, fontUrl, penWidth, controller.signal)
      .then(setLoaded)
      .catch(() => {
        if (controller.signal.aborted) return
        setFailed(true)
        done.current?.() // never leave a preloader stuck
      })
    return () => controller.abort()
  }, [text, fontUrl, penWidth])

  const [strokes, setStrokes] = React.useState<ReturnType<typeof timeline>>([])

  React.useEffect(() => {
    if (!current) return
    setStrokes(timeline(current.strokes))
    progress.set(0)
    const controls = animate(progress, 1, {
      duration: reduced ? 0 : duration,
      delay: reduced ? 0 : delay,
      ease: EASE,
      onComplete: () => done.current?.(),
    })
    return () => controls.stop()
  }, [current, duration, delay, reduced, progress])

  // Fills any sliver the pen missed, right at the end.
  const settle = useTransform(progress, [0.97, 1], [0, 1])

  if (custom && failed) return <span className={cn("text-4xl", className)}>{text}</span>
  if (!current) return <span className={cn("block aspect-[3/1] w-full", className)} />

  const [x, y, w, h] = current.viewBox

  return (
    <svg
      role="img"
      aria-label={current.label}
      viewBox={`${x} ${y} ${w} ${h}`}
      className={cn("w-full overflow-visible fill-current", className)}
    >
      <mask id={id} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}>
        <g
          transform={current.strokeTransform}
          fill="none"
          stroke="#fff"
          strokeWidth={current.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {strokes.map((s, i) => (
            <Stroke key={`${current.label}-${i}`} d={s.d} from={s.from} to={s.to} width={s.width} progress={progress} />
          ))}
        </g>
      </mask>
      <path d={current.outline} mask={`url(#${id})`} />
      <motion.path d={current.outline} style={{ opacity: settle }} />
    </svg>
  )
}

export default Signature
