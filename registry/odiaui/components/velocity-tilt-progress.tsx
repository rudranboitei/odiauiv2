"use client"

import * as React from "react"
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react"

import { cn } from "@/lib/utils"

export type VelocityTiltProgressProps = {
  /** 0 to 100 */
  value: number
  variant?: "tag" | "slats"
  label?: string
  /** Pass this to let people drag the bar. */
  onValueChange?: (value: number) => void
  className?: string
}

const SLATS = 32
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

export function VelocityTiltProgress({
  value,
  variant = "tag",
  label = "Progress",
  onValueChange,
  className,
}: VelocityTiltProgressProps) {
  const reduced = useReducedMotion()
  const target = clamp(value, 0, 100)
  const pos = useMotionValue(target)

  React.useEffect(() => {
    if (reduced) return pos.jump(target)
    const controls = animate(pos, target, {
      type: "spring",
      stiffness: 140,
      damping: 19,
    })
    return () => controls.stop()
  }, [target, pos, reduced])

  const velocity = useVelocity(pos)
  const lean = useTransform(velocity, (v) =>
    reduced ? 0 : clamp(v * -0.16, -28, 28),
  )
  const tilt = useSpring(lean, { stiffness: 220, damping: 12 })
  const trail = useSpring(pos, { stiffness: 90, damping: 20 })
  const trailWidth = useTransform(trail, (p) => `${clamp(p, 0, 100)}%`)
  const squash = useTransform(velocity, (v) =>
    reduced ? 0 : Math.min(Math.abs(v) / 500, 0.25),
  )
  const barScale = useTransform(squash, (s) => 1 - s)
  const tagScaleX = useTransform(squash, (s) => 1 + s * 0.5)
  const tagScaleY = useTransform(squash, (s) => 1 - s * 0.4)
  const width = useTransform(pos, (p) => `${clamp(p, 0, 100)}%`)
  const text = useTransform(pos, (p) => `${Math.round(clamp(p, 0, 100))}%`)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(target)}
      className={cn(
        // same colours and width as the preview, whatever your theme is
        "relative w-full max-w-[280px] [--vt-bg:#fff] [--vt-fg:#171717] [--vt-track:#e8e8e8]",
        "dark:[--vt-bg:#0f0f0f] dark:[--vt-fg:#f4f4f4] dark:[--vt-track:#292929]",
        className,
      )}
    >
      {variant === "tag" ? (
        <div className="relative h-[72px] w-full">
          <div className="bg-(--vt-track) absolute inset-x-0 bottom-0 h-3 rounded-full" />
          {!reduced && (
            <motion.div
              style={{ width: trailWidth, scaleY: barScale }}
              className="bg-(--vt-fg)/20 absolute bottom-0 left-0 h-3 rounded-full"
            />
          )}
          <motion.div
            style={{ width, scaleY: barScale }}
            className="bg-(--vt-fg) absolute bottom-0 left-0 h-3 rounded-full"
          />
          <motion.div
            style={{ left: width }}
            className="absolute bottom-[26px] w-0"
          >
            <motion.div
              style={{
                rotate: tilt,
                scaleX: tagScaleX,
                scaleY: tagScaleY,
                transformOrigin: "50% calc(100% + 12px)",
              }}
              className="absolute bottom-0 -left-8 w-16"
            >
              <motion.span className="bg-(--vt-fg) text-(--vt-bg) relative z-10 block rounded-xl py-2 text-center text-[15px] font-semibold tabular-nums">
                {text}
              </motion.span>
              <span className="bg-(--vt-fg) absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 rounded-[2px]" />
            </motion.div>
          </motion.div>
        </div>
      ) : (
        <div className="flex h-8 items-center gap-2.5">
          <div className="flex h-3.5 flex-1 gap-0.5 [perspective:300px]">
            {Array.from({ length: SLATS }, (_, i) => (
              <Slat key={i} i={i} pos={pos} tilt={tilt} />
            ))}
          </div>
          <motion.span className="w-[4ch] text-right text-[13px] font-semibold tabular-nums">
            {text}
          </motion.span>
        </div>
      )}
      {onValueChange && (
        <input
          type="range"
          min={0}
          max={100}
          value={target}
          aria-label={label}
          onChange={(e) => onValueChange(Number(e.target.value))}
          className="absolute inset-0 z-20 size-full cursor-grab touch-pan-y opacity-0"
        />
      )}
    </div>
  )
}

type SlatProps = {
  i: number
  pos: MotionValue<number>
  tilt: MotionValue<number>
}

function Slat({ i, pos, tilt }: SlatProps) {
  const reduced = useReducedMotion()
  const flip = useMotionValue(0)
  const lit = useTransform(pos, (p) =>
    Math.round((clamp(p, 0, 100) / 100) * SLATS),
  )
  const [state, setState] = React.useState(() => slatState(i, lit.get()))

  useMotionValueEvent(lit, "change", (n) => {
    const next = slatState(i, n)
    // a slat gets a kick the moment progress passes it
    if ((next === "off") !== (state === "off") && !reduced) {
      animate(flip, 0, {
        type: "spring",
        stiffness: 260,
        damping: 14,
        velocity: next === "off" ? -900 : 900,
      })
    }
    setState(next)
  })

  const near = useTransform(lit, (n) =>
    Math.max(0, 1 - Math.abs(i - n + 1) / 6),
  )
  const angle = useTransform(() => flip.get() + tilt.get() * near.get())
  const rotate = useTransform(angle, (a) => clamp(a * 0.5, -24, 24))
  const rotateY = useTransform(angle, (a) => clamp(a * 2, -75, 75))
  const scaleY = useTransform(near, (n) => 1 + n * 0.25)

  return (
    <motion.i
      style={{ rotate, rotateY, scaleY }}
      className={cn(
        "flex-1 rounded-[1px]",
        state === "off" && "bg-(--vt-track)",
        state === "on" && "bg-(--vt-fg)",
        state === "edge" && "bg-[#e4572e]",
      )}
    />
  )
}

const slatState = (i: number, lit: number) =>
  i === lit - 1 ? "edge" : i < lit ? "on" : "off"

export default VelocityTiltProgress;
