"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

type CursorTagProps = {
  label: string;
  color: string;
  className: string;
  pointerCorner?: "top-left" | "top-right" | "bottom-left";
  fromX?: number;
  fromY?: number;
  delay?: number;
  reduced: boolean | null;
};

function CursorTag({
  label,
  color,
  className,
  pointerCorner = "top-left",
  fromX = 0,
  fromY = 6,
  delay = 0,
  reduced,
}: CursorTagProps) {
  const arrowRotation =
    pointerCorner === "top-right"
      ? "rotate-90 -right-2.5 -top-3.5"
      : pointerCorner === "bottom-left"
        ? "-rotate-90 -left-2.5 -bottom-3.5"
        : "-left-2.5 -top-3.5";

  return (
    <motion.div
      aria-hidden
      initial={reduced ? false : { opacity: 0, scale: 0.85, x: fromX, y: fromY }}
      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 320,
        damping: 24,
        delay,
      }}
      className={`pointer-events-none absolute z-20 select-none ${className}`}
    >
      <div className="relative inline-flex items-center">
        <svg viewBox="0 0 18 18" className={`absolute size-3.5 ${arrowRotation}`} fill="none">
          <path
            d="M2.2 1.8L15.4 7.4L9.4 9.7L7.1 15.6L2.2 1.8Z"
            fill={color}
            stroke="white"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
        <span
          style={{ backgroundColor: color }}
          className="rounded-md px-2 py-0.5 text-[10.5px] font-semibold leading-tight tracking-tight text-white shadow-xs"
        >
          {label}
        </span>
      </div>
    </motion.div>
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Clean hero with selection bounding box, smooth load choreography, and header-sized pill CTAs. */
export function HeroCanvas() {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-bg">
      <div className="relative mx-auto flex max-w-[1100px] flex-col items-center px-4 pt-20 pb-12 text-center sm:px-6 sm:pt-28 sm:pb-16 lg:px-8">
        {/* Centerpiece inside Figma selection bounding box */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="relative inline-block border border-dashed border-fg/30 px-8 py-5 sm:px-16 sm:py-7"
        >
          {/* 8 Selection Handles */}
          <span aria-hidden className="absolute -left-1 -top-1 size-2 border border-fg/50 bg-stage" />
          <span aria-hidden className="absolute left-1/2 -top-1 size-2 -translate-x-1/2 border border-fg/50 bg-stage" />
          <span aria-hidden className="absolute -right-1 -top-1 size-2 border border-fg/50 bg-stage" />
          <span aria-hidden className="absolute -left-1 top-1/2 size-2 -translate-y-1/2 border border-fg/50 bg-stage" />
          <span aria-hidden className="absolute -right-1 top-1/2 size-2 -translate-y-1/2 border border-fg/50 bg-stage" />
          <span aria-hidden className="absolute -bottom-1 -left-1 size-2 border border-fg/50 bg-stage" />
          <span aria-hidden className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 border border-fg/50 bg-stage" />
          <span aria-hidden className="absolute -bottom-1 -right-1 size-2 border border-fg/50 bg-stage" />

          {/* Cursor Tags gliding into place on load */}
          <CursorTag
            label="UI Designer"
            color="#7c3aed"
            pointerCorner="bottom-left"
            className="-left-10 -top-9 hidden sm:block"
            fromX={-10}
            fromY={-8}
            delay={0.14}
            reduced={reduced}
          />
          <CursorTag
            label="Motion FX"
            color="#10b981"
            pointerCorner="top-left"
            className="left-[42%] -top-8"
            fromX={0}
            fromY={-10}
            delay={0.19}
            reduced={reduced}
          />
          <CursorTag
            label="Developer"
            color="#06b6d4"
            pointerCorner="top-left"
            className="left-3 top-[64%] hidden sm:block"
            fromX={-12}
            fromY={6}
            delay={0.24}
            reduced={reduced}
          />
          <CursorTag
            label="Tailwind v4"
            color="#ec4899"
            pointerCorner="top-right"
            className="-bottom-7 left-1 sm:-left-12"
            fromX={-10}
            fromY={10}
            delay={0.28}
            reduced={reduced}
          />
          <CursorTag
            label="shadcn CLI"
            color="#ef4444"
            pointerCorner="top-left"
            className="-right-2 top-3 sm:-right-10"
            fromX={12}
            fromY={-6}
            delay={0.22}
            reduced={reduced}
          />
          <CursorTag
            label="AI & Chat"
            color="#2563eb"
            pointerCorner="top-left"
            className="-bottom-7 right-2 sm:-right-12"
            fromX={10}
            fromY={10}
            delay={0.32}
            reduced={reduced}
          />

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
            className="select-none text-[clamp(4.5rem,15vw,10.5rem)] font-semibold leading-[0.88] tracking-[-0.055em] text-fg"
          >
            odiaui.
          </motion.h1>
        </motion.div>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
          className="mx-auto mt-10 max-w-[600px] text-base leading-relaxed text-muted-foreground sm:text-[18.5px]"
        >
          React components, AI chat blocks, and kinetic text built to copy and ship with Tailwind CSS v4 and Motion.
        </motion.p>

        {/* Single crisp hero CTA pill */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: EASE }}
          className="mt-8 flex items-center justify-center"
        >
          <Link
            href="/components"
            className="btn-primary group h-10 px-6 text-[13.5px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_28px_rgba(255,255,255,0.12)]"
          >
            <span>Browse components</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
