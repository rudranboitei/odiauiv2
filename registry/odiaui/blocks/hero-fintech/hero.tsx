"use client";

/**
 * Dunepay hero: black panel, centered serif headline, phone cropped by a white curve,
 * floating cards. The panel shrinks into a rounded card as you scroll.
 *
 * No nav inside: it sits under your own fixed header (top padding clears it).
 * Needs: motion, Tailwind v4, the `font-display` theme font, and the TLink /
 * usePageTransition helpers from page-transition.tsx (swap TLink for next/link if you skip those).
 * Drop in at: components/hero-fintech/hero.tsx
 */

import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { TLink, usePageTransition } from "@/components/motion/page-transition";

const EASE = [0.22, 1, 0.36, 1] as const;
const SPRING = { type: "spring", stiffness: 170, damping: 15 } as const;
const BALANCE = 2890000;
const RING_COUNT = 11;

export type HeroProps = {
  title?: string;
  description?: string;
  /** "default" shows the full hero with phone stage. "simple" shows headline and CTA only. */
  variant?: "default" | "simple";
};

/** Floating card: outer wrapper takes the scroll parallax, inner one the entrance. */
function Float({
  className,
  radius,
  x,
  y,
  from,
  delay,
  rotate = 0,
  children,
}: {
  className: string;
  radius: string;
  x: MotionValue<number>;
  y: MotionValue<number>;
  from: number;
  delay: number;
  rotate?: number;
  children: ReactNode;
}) {
  return (
    <motion.div style={{ x, y }} className={`absolute z-[16] hidden min-[900px]:block ${className}`}>
      <motion.div
        initial={{ opacity: 0, x: from, y: 30, rotate }}
        animate={{ opacity: 1, x: 0, y: 0, rotate }}
        transition={{ ...SPRING, delay }}
        className={`text-white shadow-[0_18px_40px_rgb(0_0_0/0.45)] ${radius}`}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Hero({
  title = "Run your business calmly, pay faster always",
  description = "Send invoices, split payroll and track every rupee from one secure platform. Built for speed, trust and the way Indian businesses actually pay.",
  variant = "default",
}: HeroProps) {
  const { entryDelay } = usePageTransition();
  const d = entryDelay();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  // Panel shrinks from edge to edge into an inset, rounded card.
  const R = [0, 480];
  const k = reduce || variant === "simple" ? 0 : 1;
  const mx = useTransform(scrollY, R, [0, 22 * k]);
  const mt = useTransform(scrollY, R, [0, 12 * k]);
  const radius = useTransform(scrollY, R, [0, 44 * k]);

  // Scene eases with it.
  const phoneY = useTransform(scrollY, R, [0, -70 * k]);
  const phoneScale = useTransform(scrollY, R, [1, 1 + 0.06 * k]);
  const c1x = useTransform(scrollY, R, [0, -70 * k]);
  const c1y = useTransform(scrollY, R, [0, -60 * k]);
  const c2x = useTransform(scrollY, R, [0, 70 * k]);
  const c2y = useTransform(scrollY, R, [0, -80 * k]);
  const c3x = useTransform(scrollY, R, [0, -40 * k]);
  const c3y = useTransform(scrollY, R, [0, -30 * k]);
  const c4x = useTransform(scrollY, R, [0, 50 * k]);
  const c4y = useTransform(scrollY, R, [0, -40 * k]);

  // Balance counts up once.
  const bal = useMotionValue(reduce ? BALANCE : 0);
  const balText = useTransform(bal, (v) => `₹${Math.round(v).toLocaleString("en-IN")}`);
  useEffect(() => {
    if (reduce || variant === "simple") return;
    const c = animate(bal, BALANCE, { duration: 1.7, delay: d + 0.9, ease: EASE });
    return () => c.stop();
  }, [bal, d, reduce, variant]);

  const words = title.split(" ");

  return (
    <motion.header
      style={{ marginLeft: mx, marginRight: mx, marginTop: mt, borderRadius: radius }}
      className={`relative isolate overflow-hidden bg-[#0a0a0a] text-white ${
        variant === "simple"
          ? "pb-24"
          : "min-h-[980px] min-[900px]:min-h-[940px]"
      }`}
    >
      {/* fingerprint rings */}
      {variant !== "simple" &&
        (["left", "right"] as const).map((side) => (
          <svg
            key={side}
            aria-hidden
            viewBox="0 0 340 520"
            className={`pointer-events-none absolute top-[150px] z-[5] hidden h-[520px] w-[340px] fill-none stroke-white/20 min-[900px]:block ${
              side === "left" ? "-left-[70px]" : "-right-[70px]"
            }`}
            strokeWidth={1.2}
          >
            {Array.from({ length: RING_COUNT }).map((_, i) => (
              <motion.ellipse
                key={i}
                cx={side === "left" ? 0 : 340}
                cy={260}
                rx={44 + i * 14}
                ry={79 + i * 19}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.4, delay: d + 0.2 + i * 0.09, ease: EASE }}
              />
            ))}
          </svg>
        ))}

      {/* copy */}
      <div className="relative z-20 mx-auto max-w-[900px] px-6 pt-32 text-center min-[900px]:pt-40">
        <h1 aria-label={title} className="text-[clamp(42px,7vw,70px)] leading-[1.06] !text-white min-[900px]:leading-[74px]">
          {words.map((w, i) => (
            <span key={i}>
              <span aria-hidden className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "115%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: d + 0.15 + i * 0.06, ease: EASE }}
                >
                  {w}
                </motion.span>
              </span>
              {i < words.length - 1 && " "}
            </span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: d + 0.6 }}
          className="mx-auto mt-[22px] max-w-[44ch] text-base leading-relaxed text-white/60"
        >
          {description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: d + 0.75 }}
          className="mt-[30px] flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <TLink
            href="/contact"
            className="inline-flex h-12 items-center rounded-full bg-[#b4cc82] px-7 text-[15px] font-semibold text-[#111] transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-0.5 hover:bg-[#c6dc98]"
          >
            Get started
          </TLink>
          <TLink
            href="/developers"
            className="inline-flex h-12 items-center rounded-full bg-[#1c1c1c] px-7 text-[15px] font-semibold text-white transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-0.5 hover:bg-[#2a2a2a]"
          >
            Book a demo
          </TLink>
        </motion.div>
      </div>

      {/* scene */}
      {variant !== "simple" && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
          <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[46%] w-full">
            <path d="M0 140C260 60 520 150 760 100S1200 40 1440 110V400H0z" fill="#3d5a2a" />
            <path d="M0 230C300 150 600 240 900 190S1250 160 1440 210V400H0z" fill="#97b16f" />
          </svg>

          {/* phone */}
          <motion.div
            initial={{ y: 160, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.3, delay: d + 0.45, ease: EASE }}
            className="absolute left-1/2 top-[575px] z-[12] -ml-[150px] w-[300px] min-[900px]:top-[520px]"
          >
            <motion.div style={{ y: phoneY, scale: phoneScale }} className="origin-top max-[899px]:scale-[.9]">
              <div className="relative h-[620px] w-[300px] rounded-[48px] bg-[#0d0d0d] p-2.5 shadow-[0_0_0_2px_#2a2a2a,0_40px_80px_rgb(0_0_0/0.55)]">
                <div className="relative h-full overflow-hidden rounded-[38px] bg-[#d6e2bf] px-[18px] py-3.5 text-left text-[#120c08]">
                  <div className="absolute left-1/2 top-2.5 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
                  <div className="flex justify-between px-1.5 pt-0.5 text-xs font-semibold text-[#111]">
                    <span>9:41</span>
                    <span>5G ▮▮▮</span>
                  </div>
                  <div className="mt-[30px] flex items-center justify-between font-display text-lg font-medium leading-none text-[#111]">
                    Dunepay
                    <span className="flex gap-2">
                      <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-[#111]" strokeWidth={2} strokeLinecap="round">
                        <circle cx="11" cy="11" r="6.5" />
                        <path d="M16 16l4 4" />
                      </svg>
                      <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-[#111]" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4" />
                      </svg>
                    </span>
                  </div>
                  <div className="mt-7 text-center">
                    <p className="text-xs text-[#3d4a2f]">Current balance</p>
                    <motion.strong className="mt-1 block font-display text-[40px] font-[350] leading-[1.05] tracking-[-0.02em] tabular-nums text-[#0a0a0a]">
                      {balText}
                    </motion.strong>
                    <p className="mt-1.5 text-[11.5px] text-[#3d4a2f]">+₹32,454 this week · +2.5%</p>
                  </div>
                  <div className="mt-5 flex gap-2.5">
                    {[
                      ["Deposit", "M12 5v14M6 13l6 6 6-6"],
                      ["Withdraw", "M12 19V5M6 11l6-6 6 6"],
                    ].map(([t, p]) => (
                      <b key={t} className="flex h-11 flex-1 items-center justify-center gap-[7px] rounded-[14px] bg-[#111] text-[13px] font-semibold text-white">
                        <svg viewBox="0 0 24 24" className="size-[15px] fill-none stroke-white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                          <path d={p} />
                        </svg>
                        {t}
                      </b>
                    ))}
                  </div>
                  <div className="mt-6 flex justify-between text-[13px] font-semibold text-[#111]">
                    My accounts<span className="font-normal text-[#3d4a2f]">See all</span>
                  </div>
                  <div className="mt-3 flex gap-2.5">
                    <div className="h-[90px] flex-1 rounded-2xl bg-[#f3e3c6] p-3 text-xs font-semibold text-[#111]">
                      HDFC Current<small className="mt-1 block font-normal text-[#555]">₹28,90,000</small>
                    </div>
                    <div className="h-[90px] flex-1 rounded-2xl bg-[#eef3e2] p-3 text-xs font-semibold text-[#111]">
                      Reserve Yield<small className="mt-1 block font-normal text-[#555]">₹1,15,600</small>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* floating cards */}
          <Float x={c1x} y={c1y} from={-80} delay={d + 1.15} rotate={-6} radius="rounded-[22px]" className="left-[max(24px,calc(50%-560px))] top-[490px]">
            <div className="w-[230px] rounded-[22px] bg-[#262626] px-5 py-[18px]">
              <p className="flex justify-between text-xs text-white/60">
                Total income <span>ⓘ</span>
              </p>
              <strong className="mt-2 block font-display text-[34px] font-[350] leading-none tabular-nums">₹2,34,980</strong>
              <p className="mt-3 text-xs text-[#b4cc82]">▲ 12.4% this month</p>
            </div>
          </Float>
          <Float x={c2x} y={c2y} from={80} delay={d + 1.3} rotate={5} radius="rounded-[22px]" className="right-[max(24px,calc(50%-560px))] top-[450px]">
            <div className="w-[230px] rounded-[22px] bg-[#262626] px-5 py-[18px]">
              <p className="flex justify-between text-xs text-white/60">
                Total payouts <span>ⓘ</span>
              </p>
              <strong className="mt-2 block font-display text-[34px] font-[350] leading-none tabular-nums">₹5,67,340</strong>
              <p className="mt-3 text-xs text-[#b4cc82]">▲ 1.4s median settlement</p>
            </div>
          </Float>
          <Float x={c3x} y={c3y} from={-80} delay={d + 1.45} radius="rounded-full" className="left-[max(24px,calc(50%-520px))] top-[445px]">
            <div className="flex h-9 items-center gap-2 rounded-full bg-[#262626] pl-2 pr-3.5 text-xs">
              <i className="grid size-[22px] place-items-center rounded-full bg-[#b4cc82] text-[11px] font-bold not-italic text-[#111]">▲</i>34.7%
            </div>
          </Float>
          <Float x={c4x} y={c4y} from={80} delay={d + 1.6} radius="rounded-full" className="right-[max(24px,calc(50%-470px))] top-[700px]">
            <div className="flex h-11 items-center gap-2 rounded-full bg-[#262626] py-1.5 pl-2 pr-3 text-xs">
              <span className="flex">
                {[
                  ["RM", "#b4cc82"],
                  ["AD", "#f3e3c6"],
                  ["SR", "#a9d1f0"],
                ].map(([n, c], i) => (
                  <span
                    key={n}
                    className={`grid size-[26px] place-items-center rounded-full border-2 border-[#262626] text-[10px] font-bold text-[#111] ${i ? "-ml-2" : ""}`}
                    style={{ background: c }}
                  >
                    {n}
                  </span>
                ))}
              </span>
              12k+
              <b className="grid size-[30px] place-items-center rounded-full bg-[#b4cc82] text-[#111]">↗</b>
            </div>
          </Float>

          {/* white curve crops the phone */}
          <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 z-20 h-[46%] w-full">
            <path d="M0 330C340 270 700 340 1000 300S1300 280 1440 310V400H0z" fill="#fff" />
          </svg>
        </div>
      )}
    </motion.header>
  );
}
