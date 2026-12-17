"use client";

import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PhoneMockup } from "../hero-fintech/phone-mockup";

const EASE = [0.22, 1, 0.36, 1] as const;
const fade = "[mask-image:linear-gradient(#000_58%,transparent)]";
const surfaceCard = "rounded-2xl bg-white shadow-[0_8px_28px_rgb(0_0_0/0.07)] ring-1 ring-black/[0.06]";

function CountUp({ to, prefix = "₹", className = "" }: { to: number; prefix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = prefix + Math.round(v).toLocaleString("en-IN");
      },
    });
    return () => c.stop();
  }, [inView, to, prefix]);
  return <span ref={ref} className={className}>{prefix}0</span>;
}

function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.65, ease: EASE }}
      className={`relative flex flex-col overflow-hidden rounded-3xl border border-black/[0.07] bg-[#f6f6f8] p-6 sm:p-7 ${className}`}
    >
      {children}
    </motion.div>
  );
}

const Copy = ({ title, text }: { title: string; text: string }) => (
  <div>
    <h3 className="text-xl font-semibold tracking-tight text-neutral-950 sm:text-[22px]">{title}</h3>
    <p className="mt-2 max-w-[380px] text-sm leading-relaxed text-neutral-600 sm:text-base">{text}</p>
  </div>
);

/** Faded phone top used as a subtle backdrop in feature cards. */
const GhostPhone = ({ className = "" }: { className?: string }) => (
  <div className={`rounded-t-[34px] border-[6px] border-b-0 border-neutral-950 bg-white p-3.5 ${fade} ${className}`}>
    <div className="mx-auto h-4 w-16 rounded-full bg-neutral-950" />
    <div className="mt-4 space-y-2">
      <div className="h-2.5 w-20 rounded bg-neutral-200" />
      <div className="h-14 rounded-xl bg-[#eef3e2]" />
      <div className="flex gap-2">
        <div className="h-6 flex-1 rounded-full bg-neutral-100" />
        <div className="h-6 flex-1 rounded-full bg-neutral-100" />
      </div>
    </div>
  </div>
);

const TX = [
  ["To Orbitly Pvt Ltd", "Today, 3:30 PM", "−₹2,500"],
  ["Salary credit", "Today, 11:02 AM", "+₹48,000"],
  ["Cafe Mocha", "Yesterday", "−₹320"],
];

function SpendCard() {
  return (
    <Card className="min-h-[480px] justify-between gap-6 lg:col-span-2 lg:row-span-2">
      <div className={`relative mx-auto h-[320px] w-full max-w-[260px] shrink-0 sm:h-[340px] ${fade}`}>
        <div className="h-full rounded-t-[36px] border-[7px] border-b-0 border-neutral-950 bg-white p-3 pt-5 text-left">
          <div className="mb-3 flex items-center justify-between px-1 text-[13px] font-semibold">
            Dunepay
            <span className="size-2 rounded-full bg-emerald-500" />
          </div>
          <div className="rounded-2xl border border-black/[0.08] bg-[#eef3e2]/45 p-3">
            <div className="text-[11px] text-neutral-600">Available balance</div>
            <CountUp to={500000} className="text-2xl font-semibold tracking-tight text-neutral-950" />
            <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-medium">
              {["Top up", "Transfer", "Exchange"].map((b) => (
                <span key={b} className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-neutral-800">
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className="mb-1.5 mt-3 flex justify-between px-1 text-[11px]">
            <span className="text-neutral-500">Transactions</span>
            <span className="font-medium text-[#4f7036]">See All</span>
          </div>
          {TX.map(([a, b, c], i) => (
            <motion.div
              key={a}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.35 + i * 0.2, ease: EASE }}
              className="flex items-center gap-2.5 border-b border-neutral-100 py-2 text-[11px]"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#eef3e2] text-[10px] font-semibold text-[#27401f]">
                {a[3] ?? a[0]}
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate">{a}</span>
                <small className="block text-neutral-400">{b}</small>
              </span>
              <b className="shrink-0">{c}</b>
            </motion.div>
          ))}
        </div>
      </div>
      <Copy title="Spend smarter" text="Track your expenses automatically, with no manual updates or spreadsheets needed." />
    </Card>
  );
}

function GrowCard() {
  return (
    <Card className="gap-6 lg:col-span-4 lg:grid lg:grid-cols-[1fr_minmax(0,360px)] lg:items-center">
      <Copy title="Grow your money" text="Put idle cash to work with automated treasury yields and smart reserves." />
      <div className="relative h-[210px] w-full overflow-hidden rounded-2xl bg-[#eef3e2]/70 p-3 sm:h-[225px] sm:p-4">
        <GhostPhone className="pointer-events-none absolute right-3 top-4 h-[210px] w-[195px] sm:w-[230px]" />
        <div className={`${surfaceCard} relative z-10 mt-5 w-full max-w-[230px] p-3.5 sm:mt-6`}>
          <div className="flex items-center justify-between text-[13px] font-semibold">
            <span>Treasury yield</span>
            <span className="rounded-full bg-[#eef3e2] px-2 py-0.5 text-[10px] font-medium text-[#27401f]">Live</span>
          </div>
          <svg viewBox="0 0 220 60" className="mt-2 h-14 w-full rounded-lg bg-[#f6f6f8]">
            <motion.path
              d="M0 44 L28 38 L52 40 L78 24 L104 28 L136 16 L168 20 L204 8"
              fill="none"
              stroke="#4f7036"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={{ pathLength: [0, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" }}
            />
          </svg>
          <div className="mt-2.5 flex items-center justify-between text-xs">
            <span className="flex items-center gap-2">
              <i className="size-3.5 rounded-full bg-[#97b16f]" />
              <b>Reserve Fund</b>
            </span>
            <span className="text-right">
              <b>₹1,15,600</b>
              <small className="block font-semibold text-emerald-600">+6.4% APY</small>
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}

const TODO = ["Review spending summary", "Allocate next week’s budget", "Schedule payroll payout"];

function ControlCard() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v + 1) % 4), 1200);
    return () => clearInterval(t);
  }, []);
  return (
    <Card className="justify-between gap-6 lg:col-span-2">
      <Copy title="Feel in control" text="A clean, modern interface that turns complex finances into clear, simple steps." />
      <div className="flex flex-col gap-3">
        <div className={`${surfaceCard} w-full max-w-[220px] p-4`}>
          <div className="flex items-center justify-between">
            <span className="grid size-8 place-items-center rounded-xl bg-[#eef3e2] text-xs font-semibold text-[#27401f]">₹</span>
            <span className="text-xs font-semibold text-emerald-600">+24%</span>
          </div>
          <div className="mt-3 text-xs text-neutral-500">Available balance</div>
          <CountUp to={234850} className="text-2xl font-semibold tracking-tight text-neutral-950" />
        </div>

        <div className={`${surfaceCard} ml-auto -mt-6 w-full max-w-[250px] p-3 text-[11px]`}>
          <div className="mb-2 flex items-center justify-between font-semibold">
            <span className="text-[12px]">To do list</span>
            <span className="rounded-full bg-[#eef3e2] px-2 py-0.5 text-[9px] font-medium text-[#27401f]">Add task +</span>
          </div>
          {TODO.map((t, i) => {
            const done = i < n;
            return (
              <div key={t} className="flex items-center gap-2 border-t border-neutral-100 py-1.5">
                <span
                  className={`grid size-3.5 shrink-0 place-items-center rounded-[4px] border transition-colors duration-300 ${
                    done ? "border-[#4f7036] bg-[#4f7036]" : "border-neutral-300 bg-white"
                  }`}
                >
                  <svg viewBox="0 0 12 12" className={`size-2.5 fill-none stroke-white transition-opacity ${done ? "opacity-100" : "opacity-0"}`} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                  </svg>
                </span>
                <span className={`truncate transition-colors ${done ? "text-neutral-400 line-through" : "text-neutral-700"}`}>{t}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}

function GoalsCard() {
  return (
    <Card className="justify-between gap-6 lg:col-span-2">
      <Copy title="Hit your goals" text="Set custom targets and stay motivated with real-time progress tracking." />
      <div className="relative h-[180px] overflow-hidden rounded-2xl bg-[#eef3e2]/65 p-3">
        <GhostPhone className="pointer-events-none absolute right-2 top-8 h-[175px] w-[170px] sm:w-[195px]" />
        <div className={`${surfaceCard} relative z-10 w-full max-w-[220px] p-4`}>
          <div className="flex items-start justify-between">
            <span className="text-xs text-neutral-500">Monthly revenue</span>
            <span className="text-xs font-semibold text-emerald-600">+200%</span>
          </div>
          <CountUp to={100000} className="mt-1 block text-2xl font-semibold tracking-tight text-neutral-950 sm:text-[28px]" />
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
            <div className="h-full w-4/5 rounded-full bg-[#4f7036]" />
          </div>
        </div>
      </div>
    </Card>
  );
}

export function Features({
  eyebrow = "Key benefits",
  title = "We are simplifying finances",
  description = "Everything you need, nothing you don’t. We do the heavy lifting.",
}: { eyebrow?: string; title?: string; description?: string }) {
  return (
    <section id="features" className="scroll-mt-24 bg-white px-5 py-20 text-neutral-950 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-black/10 bg-[#eef3e2]/70 px-3 py-1 text-xs font-medium uppercase tracking-wide text-[#27401f]">
            {eyebrow}
          </span>
          <h2 className="mx-auto mb-3 mt-4 max-w-2xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
            {title}
          </h2>
          <p className="text-base text-neutral-600 sm:text-lg">{description}</p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-6">
          <SpendCard />
          <GrowCard />
          <ControlCard />
          <GoalsCard />
        </div>
      </div>
    </section>
  );
}

/* ---------- Dark "orbit" section: phone with floating feature labels ---------- */

const LEFT = [
  ["Invoices", "#97b16f"],
  ["Payroll", "#34d399"],
  ["Cards", "#b4cc82"],
  ["Transfers", "#7d9a4f"],
  ["Budgets", "#6ee7b7"],
];
const RIGHT = [
  ["Analytics", "#86efac"],
  ["Approvals", "#97b16f"],
  ["Reports", "#34d399"],
  ["Payouts", "#b4cc82"],
  ["Taxes", "#a7f3d0"],
];
const OFFSET = [0, 20, 36, 20, 0];

function Chip({ label, color, i, dur = 0 }: { label: string; color: string; i: number; dur?: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: i * 0.06 }}
    >
      <motion.span
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4.8 + dur, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.07] px-3 py-2 text-xs font-medium text-white backdrop-blur sm:text-sm"
      >
        <span className="size-2.5 shrink-0 rounded-full" style={{ background: color }} />
        {label}
      </motion.span>
    </motion.span>
  );
}

export function FeatureOrbit({
  badge = "One app",
  title = "A calmer way to move money",
  description = "Dunepay makes business finance natural and effortless. Pay, invoice, and track everything from one calm place without switching tools.",
}: { badge?: string; title?: string; description?: string }) {
  return (
    <section id="how" className="scroll-mt-24 bg-white px-4 pb-16 sm:px-6 md:pb-24">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] bg-neutral-950 bg-[radial-gradient(65%_45%_at_50%_0,#27401f_0,transparent_70%)] px-5 pt-16 text-white sm:rounded-[36px] md:pt-20">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wide text-[#d6e2bf]">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            {badge}
          </span>
          <h2 className="mx-auto mb-4 mt-5 max-w-3xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto max-w-xl text-pretty text-sm leading-relaxed text-white/65 sm:text-base">{description}</p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2 lg:hidden">
          {[...LEFT, ...RIGHT].map(([l, c], i) => (
            <Chip key={l} label={l} color={c} i={i} />
          ))}
        </div>

        <div className="relative mx-auto mt-10 h-[420px] sm:h-[520px] lg:h-[580px]">
          <div className="absolute left-1/2 top-0 origin-top -translate-x-1/2 scale-[.68] sm:scale-[.82] lg:scale-[.8] [mask-image:linear-gradient(#000_62%,transparent)]">
            <PhoneMockup />
          </div>
          <div className="absolute right-[calc(50%+152px)] top-10 hidden flex-col items-end gap-5 lg:flex">
            {LEFT.map(([l, c], i) => (
              <div key={l} className="flex items-center" style={{ marginRight: OFFSET[i] }}>
                <Chip label={l} color={c} i={i} dur={i * 0.4} />
                <span className="h-px w-8 bg-linear-to-r from-white/10 to-white/30" />
              </div>
            ))}
          </div>
          <div className="absolute left-[calc(50%+152px)] top-10 hidden flex-col items-start gap-5 lg:flex">
            {RIGHT.map(([l, c], i) => (
              <div key={l} className="flex flex-row-reverse items-center" style={{ marginLeft: OFFSET[i] }}>
                <Chip label={l} color={c} i={i} dur={i * 0.4} />
                <span className="h-px w-8 bg-linear-to-l from-white/10 to-white/30" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
