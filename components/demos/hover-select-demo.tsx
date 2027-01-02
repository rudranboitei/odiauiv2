"use client"

import { MotionConfig, motion, type Variants } from "motion/react"

import { HoverSelect } from "@/registry/odiaui/components/hover-select"

const TEXT = "Your logo"

const mark: Variants = {
  idle: { rotate: 0, scale: 1 },
  active: { rotate: 90, scale: 1.08 },
}

const letter: Variants = {
  idle: { y: 0 },
  active: (i: number) => ({
    y: ["0em", "-0.09em", "0em"],
    transition: { duration: 0.55, delay: 0.12 + i * 0.035 },
  }),
}

export function HoverSelectDemo() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-80 w-full items-center justify-center px-12 py-24">
        <HoverSelect showSize showCursor aria-label="Your logo">
          <span
            aria-hidden="true"
            className="flex items-center gap-[0.22em] whitespace-nowrap px-[0.24em] py-[0.14em] text-[clamp(34px,9vw,84px)] font-bold leading-tight tracking-tight"
          >
            <motion.svg
              viewBox="0 0 40 40"
              className="size-[0.82em] fill-(--hs-c)"
              variants={mark}
              transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
            >
              <path d="M2 2h17v17C9.6 19 2 11.4 2 2zm36 0v17H21C21 9.6 28.6 2 38 2zM2 38V21h17c0 9.4-7.6 17-17 17zm36 0H21V21c9.4 0 17 7.6 17 17z" />
            </motion.svg>
            <span className="flex">
              {[...TEXT].map((char, i) => (
                <motion.span key={i} custom={i} variants={letter} className="inline-block whitespace-pre">
                  {char}
                </motion.span>
              ))}
            </span>
          </span>
        </HoverSelect>
      </div>
    </MotionConfig>
  )
}

export function HoverSelectFullPreview() {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-neutral-100 dark:bg-neutral-950">
      <HoverSelectDemo />
    </div>
  )
}
