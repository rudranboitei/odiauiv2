"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRightIcon, CheckDuotoneIcon, CodeDuotoneIcon, CraftDuotoneIcon } from "./icons";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Smooth screenshot-matched sky-blue hero (no clouds). */
export function HeroCanvas({ totalCount }: { totalCount: number }) {
  const reduced = useReducedMotion();

  const enter = (delay: number, y = 16) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.58, ease: EASE, delay },
        };

  return (
    <section className="pine-hero-bg relative overflow-hidden rounded-b-[32px] px-5 pt-28 pb-0 text-white sm:rounded-b-[44px] sm:pt-36">
      {/* Subtle architectural hairline grid fading cleanly into sky-blue gradient */}
      <div aria-hidden className="pine-grid-overlay pointer-events-none absolute inset-0" />

      {/* Centered Hero Copy */}
      <div className="relative z-10 mx-auto flex max-w-[820px] flex-col items-center text-center">
        <motion.div {...enter(0)}>
          <Link
            href="/components"
            className="inline-flex h-8 items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25"
          >
            <span className="size-1.5 rounded-full bg-white" aria-hidden />
            <span>{totalCount} open-source components, blocks &amp; templates</span>
          </Link>
        </motion.div>

        <motion.h1
          {...enter(0.06)}
          className="mt-6 text-balance text-[clamp(2.85rem,6.8vw,5.1rem)] font-bold leading-[1.01] tracking-[-0.045em] text-white"
        >
          Components, not
          <br />
          boilerplate
        </motion.h1>

        <motion.p
          {...enter(0.12)}
          className="mt-5 max-w-[520px] text-[15.5px] leading-[1.6] text-white/78 sm:text-[17px]"
        >
          Copy-paste React components that <strong className="font-semibold text-white">feel hand-built</strong>.
          <br className="hidden sm:block" />
          {" "}Fluid Motion physics, <strong className="font-semibold text-white">Tailwind CSS v4</strong>, and{" "}
          <strong className="font-semibold text-white">one-command install</strong>.
        </motion.p>

        <motion.div {...enter(0.18)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/components" className="btn-hero-primary h-11 px-7 text-[14px]">
            <span>Browse components</span>
            <ArrowRightIcon className="size-4" />
          </Link>
          <Link href="/docs/installation" className="btn-hero-secondary h-11 px-6 text-[14px]">
            <span>Installation</span>
          </Link>
        </motion.div>
      </div>

      {/* Bottom Fanned Floating Showcase Cards */}
      <motion.div
        {...enter(0.24, 28)}
        className="relative z-10 mx-auto mt-14 flex h-[230px] max-w-[740px] items-end justify-center sm:mt-16 sm:h-[265px]"
      >
        {/* Soft architectural side peeks */}
        <div
          aria-hidden
          className="absolute bottom-[-22px] left-[3%] hidden h-[170px] w-[165px] -rotate-12 rounded-2xl border border-white/10 bg-white/[0.09] p-4 backdrop-blur-md sm:block"
        >
          <div className="space-y-2.5 opacity-75">
            <div className="h-2.5 w-16 rounded-full bg-white/45" />
            <div className="h-2 w-24 rounded-full bg-white/25" />
            <div className="h-14 w-full rounded-xl bg-white/15" />
          </div>
        </div>
        <div
          aria-hidden
          className="absolute right-[3%] bottom-[-22px] hidden h-[170px] w-[165px] rotate-12 rounded-2xl border border-white/20 bg-white/18 p-4 backdrop-blur-md sm:block"
        >
          <div className="space-y-2.5 opacity-75">
            <div className="h-2.5 w-14 rounded-full bg-white/45" />
            <div className="h-2 w-20 rounded-full bg-white/25" />
            <div className="h-14 w-full rounded-xl bg-white/15" />
          </div>
        </div>

        {/* Center Crisp Elevated White Sleeve */}
        <div className="relative flex w-full max-w-[540px] items-end justify-center rounded-t-[28px] bg-white px-5 pt-7 pb-0 shadow-[0_-14px_60px_-10px_rgba(30,58,95,0.22)] sm:px-8">
          {/* Left Fanned Card: CLI */}
          <motion.div
            whileHover={reduced ? undefined : { y: -4, rotate: -3 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="relative -mr-5 mb-2 w-[48%] -rotate-[5deg] rounded-2xl bg-[#f5f6f7] p-4 text-left shadow-[0_14px_34px_-12px_rgba(15,23,42,0.16)] sm:p-5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#0d0d0d] shadow-xs">
              <CodeDuotoneIcon className="size-3.5 text-[#1d8fe1]" />
              Install
            </span>
            <p className="mt-3 font-mono text-[10.5px] leading-relaxed text-[#5c6370] sm:text-[11px]">
              $ npx shadcn@latest
              <br />
              add odiaui/lanyard
              <br />
              <span className="font-medium text-[#1d8fe1]">✓ 1 file written</span>
              <br />
              <span className="text-[#8a919e]">✓ Tailwind v4 ready</span>
            </p>
          </motion.div>

          {/* Right Fanned Card: Component */}
          <motion.div
            whileHover={reduced ? undefined : { y: -5, rotate: 2 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="relative z-10 -ml-3 mb-4 w-[54%] rotate-[3deg] rounded-2xl bg-white p-4 text-left shadow-[0_20px_48px_-14px_rgba(15,23,42,0.2)] ring-1 ring-black/[0.04] sm:p-5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f2fc] px-2.5 py-1 text-[11px] font-medium text-[#145f9a]">
              <CraftDuotoneIcon className="size-3.5" />
              Ready to ship
            </span>
            <p className="mt-3 text-[13.5px] font-semibold text-[#0d0d0d]">Magnetic Letters</p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#5c6370]">
              Clean TypeScript source, zero runtime lock-in, full Motion physics.
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[#1d8fe1]">
              <CheckDuotoneIcon className="size-3.5" />
              <span>MIT open source</span>
            </div>
          </motion.div>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white via-white/95 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
