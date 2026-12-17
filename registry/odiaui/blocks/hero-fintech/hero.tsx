"use client";

import { motion } from "motion/react";
import { NotificationWidget, PayrollWidget, SalariesWidget } from "./hero-widgets";
import { PhoneMockup } from "./phone-mockup";
import { StoreButtons } from "./store-buttons";

const EASE = [0.22, 1, 0.36, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

export type HeroProps = {
  badge?: string;
  title?: string;
  description?: string;
  /** "default" shows the full hero with phone stage. "simple" shows headline and CTA only. */
  variant?: "default" | "simple";
};

function Badge({ children }: { children: string }) {
  return (
    <span className="inline-flex h-8 items-center gap-2 rounded-full border border-black/10 bg-white/80 py-1 pl-2.5 pr-3.5 text-xs font-medium uppercase leading-none tracking-wide text-neutral-800 shadow-sm backdrop-blur">
      <span className="relative grid size-2.5 place-items-center">
        <span className="absolute size-full animate-ping rounded-full bg-emerald-400/70" />
        <span className="relative size-2 rounded-full bg-emerald-500" />
      </span>
      {children}
    </span>
  );
}

export function Hero({
  badge = "Dunepay 2.0 launching soon",
  title = "Run your business calmly, pay faster always",
  description = "Send invoices, split payroll and track every rupee from one secure, modern platform built for speed and trust.",
  variant = "default",
}: HeroProps) {
  return (
    <section className="relative pt-[100px] md:pt-[124px]">
      <div className="mx-auto max-w-7xl px-5 text-center">
        <motion.div {...rise(0)}><Badge>{badge}</Badge></motion.div>

        <motion.h1 {...rise(0.08)} className="mx-auto mb-5 mt-6 max-w-4xl text-balance text-[40px] font-semibold leading-[1.06] tracking-[-0.035em] text-neutral-950 sm:text-6xl lg:text-7xl">
          {title}
        </motion.h1>

        <motion.p {...rise(0.16)} className="mx-auto max-w-[780px] text-pretty text-base leading-relaxed text-neutral-700 sm:text-lg">
          {description}
        </motion.p>

        <motion.div {...rise(0.24)} className="mb-8 mt-8 md:mb-10"><StoreButtons /></motion.div>

        {/* stage */}
        {variant !== "simple" && (
          <div className="relative isolate h-[470px] overflow-hidden rounded-[28px] bg-[radial-gradient(60%_50%_at_50%_18%,#fffbe0_0,transparent_70%),linear-gradient(#fff,#eef3e2_45%,#d3e0b8)] sm:h-[560px] lg:h-[660px] lg:rounded-[36px]">
            <svg aria-hidden viewBox="0 0 1440 660" preserveAspectRatio="none" className="absolute inset-0 size-full">
              <path d="M0 300C240 220 420 290 640 240S1050 180 1440 270V660H0z" fill="#d6e2bf" />
              <path d="M0 410C260 320 520 400 760 340S1200 310 1440 380V660H0z" fill="#bccf98" />
              <path d="M0 540C300 450 600 540 900 480S1250 450 1440 500V660H0z" fill="#97b16f" />
            </svg>
            <div className="absolute inset-0 bg-linear-to-b from-white to-transparent to-40%" />

            <PayrollWidget />
            <SalariesWidget />
            <NotificationWidget />

            {/* phone: outer = position/scale, inner = entrance animation */}
            <div className="absolute left-1/2 top-[130px] z-10 origin-top -translate-x-1/2 scale-[.74] sm:top-[190px] sm:scale-90 lg:top-[260px] lg:scale-100">
              <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.3, ease: EASE }}>
                <PhoneMockup />
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
