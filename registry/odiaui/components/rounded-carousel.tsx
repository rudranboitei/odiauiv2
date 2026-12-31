"use client"

import * as React from "react"
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type PanInfo,
} from "motion/react"

import { cn } from "@/lib/utils"

export type RoundedCarouselSlide = {
  image: string
  alt?: string
  title?: string
  text?: string
}

export type RoundedCarouselProps = {
  slides: RoundedCarouselSlide[]
  autoPlay?: boolean
  delay?: number
  label?: string
  /** "default" shows the next button. "minimal" hides it (drag/keyboard still work). */
  variant?: "default" | "minimal"
  className?: string
}

const INTRO = 1.7
const SPRING = { type: "spring", stiffness: 90, damping: 17 } as const

const mod = (n: number, m: number) => ((n % m) + m) % m
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const ease = (t: number) => 1 - Math.pow(1 - clamp(t, 0, 1), 4)

export function RoundedCarousel({
  slides,
  autoPlay = true,
  delay = 3000,
  label = "Featured",
  variant = "default",
  className,
}: RoundedCarouselProps) {
  const count = slides.length
  const reduced = useReducedMotion()
  const stageRef = React.useRef<HTMLDivElement>(null)
  const inView = useInView(stageRef, { amount: 0.4 })

  const pos = useMotionValue(0)
  const intro = useMotionValue(0)
  const target = React.useRef(0)
  const dragFrom = React.useRef(0)

  const [index, setIndex] = React.useState(0)
  const [ready, setReady] = React.useState(false)
  const [hover, setHover] = React.useState(false)
  const [focus, setFocus] = React.useState(false)
  const [dragging, setDragging] = React.useState(false)

  React.useEffect(() => {
    if (reduced) {
      intro.set(INTRO)
      setReady(true)
      return
    }
    const controls = animate(intro, INTRO, {
      duration: INTRO,
      ease: "linear",
      onComplete: () => setReady(true),
    })
    return () => controls.stop()
  }, [intro, reduced])

  const go = React.useCallback(
    (next: number, velocity = 0) => {
      target.current = next
      setIndex(next)
      if (reduced) pos.jump(next)
      else animate(pos, next, { ...SPRING, velocity })
    },
    [pos, reduced]
  )

  const playing = autoPlay && !reduced && ready && inView && !hover && !focus && !dragging

  React.useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      if (!document.hidden) go(target.current + 1)
    }, delay)
    return () => window.clearInterval(id)
  }, [playing, delay, go, index])

  // distance in px between the centre card and its neighbour
  const step = () => {
    const card = stageRef.current?.firstElementChild as HTMLElement | null
    return (card?.offsetWidth ?? 320) * 0.62
  }

  const onPanStart = () => {
    pos.stop()
    dragFrom.current = pos.get()
    setDragging(true)
  }

  const onPan = (_: PointerEvent, info: PanInfo) => {
    pos.set(dragFrom.current - info.offset.x / step())
  }

  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    setDragging(false)
    const velocity = -info.velocity.x / step()
    go(Math.round(pos.get() + clamp(velocity * 0.2, -1, 1)), velocity)
  }

  if (!count) return null

  return (
    <div className={cn("@container flex w-full flex-col items-center", className)}>
      <motion.div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onPanStart={onPanStart}
        onPan={onPan}
        onPanEnd={onPanEnd}
        onPointerEnter={(e) => setHover(e.pointerType === "mouse")}
        onPointerLeave={() => setHover(false)}
        onFocus={(e) => setFocus(e.currentTarget.matches(":focus-visible"))}
        onBlur={() => setFocus(false)}
        onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
          e.preventDefault()
          go(target.current + (e.key === "ArrowRight" ? 1 : -1))
        }}
        className="relative h-[calc(var(--w)*1.5+20px)] w-full cursor-grab touch-pan-y select-none overflow-hidden [--w:min(320px,64cqw,44svh)] [[data-catalog-card]_&]:[--w:140px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring active:cursor-grabbing"
      >
        {slides.map((slide, i) => (
          <Card
            key={`${slide.image}-${i}`}
            slide={slide}
            i={i}
            count={count}
            pos={pos}
            intro={intro}
            active={mod(index, count) === i}
          />
        ))}
      </motion.div>

      {variant !== "minimal" && (
        <motion.button
          type="button"
          aria-label="Next slide"
          onClick={() => go(target.current + 1)}
          whileTap={reduced ? undefined : { scale: 0.97 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="mt-4 h-11 w-14 cursor-pointer rounded-full bg-neutral-500 text-xl text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-neutral-700"
        >
          →
        </motion.button>
      )}
    </div>
  )
}

type CardProps = {
  slide: RoundedCarouselSlide
  i: number
  count: number
  pos: MotionValue<number>
  intro: MotionValue<number>
  active: boolean
}

function Card({ slide, i, count, pos, intro, active }: CardProps) {
  const [loaded, setLoaded] = React.useState(false)
  const reduced = useReducedMotion()

  // signed distance of this card from the centre, wrapping around
  const offset = useTransform(pos, (p) => {
    const d = mod(i - p, count)
    return d > count / 2 ? d - count : d
  })
  const near = useTransform(offset, (d) => Math.min(Math.abs(d), 1))
  const far = useTransform(offset, (d) => clamp(Math.abs(d) - 1, 0, 1))
  const spread = useTransform(intro, (t) => ease((t - 0.8) / 0.9))

  const x = useTransform(() => {
    const d = offset.get()
    return `${Math.sign(d) * (near.get() * 62 + far.get() * 20) * spread.get()}%`
  })
  const scale = useTransform(() => 1 - near.get() * 0.24 - far.get() * 0.14)
  const zIndex = useTransform(offset, (d) => 100 - Math.round(Math.abs(d) * 10))
  const opacity = useTransform(() => {
    const a = Math.abs(offset.get())
    return clamp((2 - a) * 2, 0, 1) * (a < 0.5 ? 1 : spread.get())
  })
  const clipPath = useTransform(intro, (t) => {
    const cut = (1 - ease(t / 0.9)) * 24
    return `inset(${cut}% 0% round calc(var(--w) * 0.17))`
  })
  const shade = useTransform(() => near.get() * 0.18 + far.get() * 0.2)

  const blurred = Boolean(slide.title)

  return (
    <motion.div
      role="group"
      aria-roledescription="slide"
      aria-label={`${i + 1} of ${count}`}
      aria-hidden={!active}
      style={{ x, scale, zIndex, opacity, clipPath }}
      className="absolute top-2.5 left-[calc(50%-var(--w)/2)] h-[calc(var(--w)*1.5)] w-(--w) overflow-hidden rounded-[calc(var(--w)*0.17)] bg-neutral-500 text-white"
    >
      <motion.img
        ref={(node: HTMLImageElement | null) => {
          if (node?.complete && node.naturalWidth) setLoaded(true)
        }}
        src={slide.image}
        alt={slide.alt ?? ""}
        draggable={false}
        onLoad={() => setLoaded(true)}
        initial={{ opacity: 0, filter: "blur(24px)", scale: 1.15 }}
        animate={
          loaded
            ? {
                opacity: 1,
                filter: blurred ? "blur(30px) saturate(1.3)" : "blur(0px) saturate(1)",
                scale: blurred ? 1.3 : 1,
              }
            : undefined
        }
        transition={
          reduced
            ? { duration: 0 }
            : { duration: 1.1, delay: 0.3, ease: [0.2, 0.9, 0.2, 1] }
        }
        className="pointer-events-none absolute inset-0 size-full object-cover"
      />

      {slide.title && (
        <div className="absolute inset-0 flex flex-col justify-between bg-black/20 px-[10%] pt-[24%] pb-[10%] text-center">
          <h3 className="text-[calc(var(--w)*0.085)] leading-[1.15] font-bold tracking-tight text-balance">
            {slide.title}
          </h3>
          {slide.text && (
            <p className="text-[max(12px,calc(var(--w)*0.045))] leading-snug opacity-85">
              {slide.text}
            </p>
          )}
        </div>
      )}

      <motion.div
        aria-hidden
        style={{ opacity: shade }}
        className="pointer-events-none absolute inset-0 bg-black"
      />
    </motion.div>
  )
}

export default RoundedCarousel;
