"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

function Glass({ className = "", delay = 0, children }: { className?: string; delay?: number; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -8, 0] }}
      transition={reduce ? { duration: 0.6 } : { opacity: { duration: 0.6, delay: 0.5 + delay }, y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay } }}
      className={`absolute z-20 rounded-[28px] border border-white/80 bg-white/70 p-4 text-left shadow-[0_14px_40px_rgb(0_0_0/0.14),inset_0_1px_0_#fff] backdrop-blur-xl backdrop-saturate-150 ${className}`}
    >
      {children}
    </motion.div>
  );
}

const Label = ({ icon, children, extra }: { icon: ReactNode; children: ReactNode; extra?: ReactNode }) => (
  <div className="mb-3 flex items-center gap-2 text-[13px] font-semibold text-neutral-600">
    <span className="grid size-[22px] place-items-center rounded-[7px] bg-neutral-950">{icon}</span>
    {children}
    {extra}
  </div>
);
const ico = "size-[13px] fill-none stroke-white";

export function PayrollWidget() {
  return (
    <Glass className="hidden w-48 md:block md:left-4 md:top-[250px] lg:left-[calc(50%-470px)] lg:top-[330px] lg:w-60">
      <Label icon={<svg aria-hidden viewBox="0 0 24 24" className={ico} strokeWidth={2.4} strokeLinecap="round"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>}>Upcoming Payroll</Label>
      <div className="flex items-center gap-3.5">
        <svg aria-hidden viewBox="0 0 70 70" className="size-[70px]">
          <circle cx="35" cy="35" r="28" fill="none" stroke="rgb(0 0 0 / .08)" strokeWidth={9} />
          <motion.circle cx="35" cy="35" r="28" fill="none" stroke="#111" strokeWidth={9} strokeLinecap="round" strokeDasharray="176" initial={{ strokeDashoffset: 176 }} animate={{ strokeDashoffset: 176 * 0.18 }} transition={{ duration: 1.4, delay: 0.8, ease: "easeOut" }} transform="rotate(-90 35 35)" />
        </svg>
        <div>
          <b className="text-[34px] leading-none tracking-tight">82%</b>
          <small className="mt-1 block text-xs text-neutral-500">Q4 processing<br />Dec 2026</small>
        </div>
      </div>
    </Glass>
  );
}

export function SalariesWidget() {
  return (
    <Glass delay={1} className="hidden w-52 md:block md:right-4 md:top-[230px] lg:left-[calc(50%+230px)] lg:right-auto lg:top-[290px] lg:w-[290px]">
      <Label icon={<svg aria-hidden viewBox="0 0 24 24" className={ico} strokeWidth={2.4} strokeLinecap="round"><path d="M3 17l6-6 4 4 8-8" /></svg>} extra={<span className="ml-auto text-xs font-semibold text-emerald-700">▲ 6.2%</span>}>Total Salaries</Label>
      <div className="text-xl font-bold tracking-tight lg:text-[30px]">₹12,40,000<span className="text-neutral-400">.00</span></div>
      <svg aria-hidden viewBox="0 0 260 60" className="mt-2 h-[58px] w-full">
        <defs><linearGradient id="dp-spark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#111" stopOpacity=".25" /><stop offset="1" stopColor="#111" stopOpacity="0" /></linearGradient></defs>
        <path d="M0 46C30 40 40 50 70 36S110 30 140 34 190 12 220 18 245 8 260 6V60H0z" fill="url(#dp-spark)" />
        <motion.path d="M0 46C30 40 40 50 70 36S110 30 140 34 190 12 220 18 245 8 260 6" fill="none" stroke="#111" strokeWidth={2.5} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: 0.9, ease: "easeOut" }} />
      </svg>
    </Glass>
  );
}

/** iOS-style notification banner. Sits above the phone on mobile, beside it on desktop. */
export function NotificationWidget() {
  return (
    <Glass delay={2} className="inset-x-3 top-5 mx-auto flex max-w-[340px] items-center gap-2.5 rounded-3xl !p-3 lg:left-[calc(50%+250px)] lg:right-auto lg:top-[470px] lg:mx-0 lg:w-[300px] lg:max-w-none">
      <span className="grid size-[38px] shrink-0 place-items-center rounded-[10px] bg-neutral-950">
        <svg aria-hidden viewBox="0 0 24 24" className="size-[22px] fill-white"><path d="M2 20c5-9 9-9 13-3s6 2 7-4v10H2z" /><circle cx="18" cy="7" r="3.5" /></svg>
      </span>
      <div className="flex-1 text-[13px] leading-snug">
        <b className="flex justify-between text-sm">Payment received<em className="text-xs font-normal not-italic text-neutral-500">now</em></b>
        ₹48,000 from Orbitly Pvt Ltd landed in your account.
      </div>
    </Glass>
  );
}
