"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

type CursorTagProps = {
  label: string;
  color: string;
  className: string;
  pointerCorner?: "top-left" | "top-right" | "bottom-left";
  delay?: number;
  reduced: boolean | null;
};

function CursorTag({
  label,
  color,
  className,
  pointerCorner = "top-left",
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
      initial={reduced ? false : { opacity: 0, scale: 0.88, y: 4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 380,
        damping: 26,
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

/** Clean hero with selection bounding box, larger typography, and lightweight one-shot micro-animations. */
export function HeroCanvas({ itemCount }: { itemCount: number }) {
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-bg">
      <div className="relative mx-auto flex max-w-[1100px] flex-col items-center px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-24 sm:pb-16 lg:px-8">
        {/* Static status badge (not a link) */}
        <motion.span
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1 text-xs font-medium text-muted-foreground"
        >
          <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
          <span>{itemCount} open-source components, blocks &amp; templates</span>
        </motion.span>

        {/* Centerpiece inside Figma selection bounding box */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.48, delay: 0.06, ease: EASE }}
          className="relative mt-11 inline-block border border-dashed border-fg/30 px-8 py-5 sm:px-16 sm:py-7"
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

          {/* Cursor Tags with staggered spring pop-in */}
          <CursorTag
            label="UI Designer"
            color="#7c3aed"
            pointerCorner="bottom-left"
            className="-left-10 -top-9 hidden sm:block"
            delay={0.14}
            reduced={reduced}
          />
          <CursorTag
            label="Motion FX"
            color="#10b981"
            pointerCorner="top-left"
            className="left-[42%] -top-8"
            delay={0.19}
            reduced={reduced}
          />
          <CursorTag
            label="Developer"
            color="#06b6d4"
            pointerCorner="top-left"
            className="left-3 top-[64%] hidden sm:block"
            delay={0.24}
            reduced={reduced}
          />
          <CursorTag
            label="Tailwind v4"
            color="#ec4899"
            pointerCorner="top-right"
            className="-bottom-7 left-1 sm:-left-12"
            delay={0.28}
            reduced={reduced}
          />
          <CursorTag
            label="shadcn CLI"
            color="#ef4444"
            pointerCorner="top-left"
            className="-right-2 top-3 sm:-right-10"
            delay={0.22}
            reduced={reduced}
          />
          <CursorTag
            label="AI & Chat"
            color="#2563eb"
            pointerCorner="top-left"
            className="-bottom-7 right-2 sm:-right-12"
            delay={0.32}
            reduced={reduced}
          />

          <h1 className="select-none text-[clamp(4.5rem,15vw,10.5rem)] font-semibold leading-[0.88] tracking-[-0.055em] text-fg">
            odiaui.
          </h1>
        </motion.div>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
          className="mx-auto mt-10 max-w-[600px] text-base leading-relaxed text-muted-foreground sm:text-[18.5px]"
        >
          React components, AI chat blocks, and kinetic text built to copy and ship with Tailwind CSS v4 and Motion.
        </motion.p>

        {/* Only Browse components and Explore blocks have links */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Link href="/components" className="btn-primary group h-11 px-7 text-sm">
            <span>Browse components</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
          <Link href="/blocks" className="btn-secondary h-11 px-7 text-sm">
            <span>Explore blocks</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
