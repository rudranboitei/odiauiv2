"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { SplitText } from "@/components/motion/split-text";

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTO_MS = 6000;

type Step = {
  title: string;
  text: string;
  icon: ReactNode;
  card: { heading: string; big: string; sub: string; rows: [string, string, string][] };
};

const STEPS: Step[] = [
  {
    title: "Connect your bank",
    text: "Link your current account through secure bank APIs. HDFC, ICICI, Axis, Kotak and SBI connect in about five minutes.",
    icon: (
      <>
        <path d="M3 10l9-6 9 6" />
        <path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" />
      </>
    ),
    card: {
      heading: "Accounts",
      big: "₹28,90,000",
      sub: "HDFC Current · synced just now",
      rows: [
        ["HD", "HDFC Current", "₹28,90,000"],
        ["RY", "Reserve Yield", "₹1,15,600"],
        ["IC", "ICICI Current", "₹4,20,000"],
      ],
    },
  },
  {
    title: "Add your people and vendors",
    text: "Upload a CSV or sync from your ERP. We verify every GSTIN and bank account before the first payment.",
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20c.6-3.5 3.2-5.5 6.5-5.5s5.9 2 6.5 5.5" />
        <path d="M16 5a3.5 3.5 0 010 6.5M18.5 14.8c1.7.7 2.7 2.5 3 5.2" />
      </>
    ),
    card: {
      heading: "Payees",
      big: "52 verified",
      sub: "GSTIN and account checks passed",
      rows: [
        ["KL", "Kaveri Logistics", "Vendor"],
        ["AD", "Arjun Das", "Payroll"],
        ["AS", "Apex Studio", "Vendor"],
      ],
    },
  },
  {
    title: "Set the rules once",
    text: "Choose who approves what, cap each virtual card and set department budgets. Rules apply to every payment.",
    icon: (
      <>
        <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" />
        <path d="M8.5 12l2.5 2.5L15.5 10" />
      </>
    ),
    card: {
      heading: "Rules",
      big: "₹25,000",
      sub: "Above this needs a second approver",
      rows: [
        ["AP", "Bills above ₹25,000", "On"],
        ["AW", "AWS Cloud card cap", "₹2.5L"],
        ["EN", "Engineering budget", "₹4.0L"],
      ],
    },
  },
  {
    title: "Pay, then forget the paperwork",
    text: "Run payroll, send invoices and pay vendors together. TDS, GST credit and ledgers sort themselves out.",
    icon: (
      <>
        <path d="M21 3L10 14" />
        <path d="M21 3l-7 18-4-7-7-4z" />
      </>
    ),
    card: {
      heading: "Payouts",
      big: "₹6,18,000",
      sub: "24 vendors · settled in 1.6s",
      rows: [
        ["FH", "Fleet Hub South", "₹1,80,000"],
        ["CI", "Cloud Infra", "₹95,000"],
        ["PD", "Peakline Design", "₹65,000"],
      ],
    },
  },
];

export function HowItWorks({
  id = "how-it-works",
  eyebrow = "Simple steps",
  title = "How it works",
  description = "No long setup and no consultants. Most teams make their first payout the same day.",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  // advance on a timer; clicking a step restarts it
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [active, reduce]);

  const s = STEPS[active];
  return (
    <section id={id} className="scroll-mt-24 bg-white px-5 py-20 text-neutral-950 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        <div className="mb-14 text-center">
          <p className="text-sm text-neutral-600">{eyebrow}</p>
          <SplitText className="mx-auto mt-3 text-[40px] leading-[1.06] sm:text-[56px] sm:leading-[60px]">
            {title}
          </SplitText>
          <p className="mx-auto mt-4 max-w-[44ch] text-base text-neutral-600">{description}</p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative h-[420px] overflow-hidden rounded-[28px] bg-[#eef3e2] sm:h-[460px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="absolute inset-x-6 bottom-6 top-[88px] rounded-2xl bg-white p-5 shadow-[0_16px_40px_rgb(39_64_31/0.12)] sm:inset-x-10"
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-xl text-neutral-950">{s.card.heading}</p>
                  <span className="size-2 rounded-full bg-emerald-500" />
                </div>
                <p className="mt-4 font-display text-4xl leading-none text-neutral-950 tabular-nums">{s.card.big}</p>
                <p className="mt-1.5 text-sm text-neutral-600">{s.card.sub}</p>
                <ul className="mt-5 divide-y divide-black/[0.06]">
                  {s.card.rows.map(([i, a, b]) => (
                    <li key={a} className="flex items-center gap-3 py-2.5 text-sm">
                      <span className="grid size-8 place-items-center rounded-lg bg-[#eef3e2] text-[11px] font-semibold text-[#27401f]">
                        {i}
                      </span>
                      <span className="flex-1 text-neutral-950">{a}</span>
                      <span className="text-neutral-600">{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={active}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="absolute left-6 top-7 rounded-full bg-[#b4cc82] px-4 py-2 text-sm font-medium text-[#27401f] sm:left-10"
              >
                {s.title}
              </motion.span>
            </AnimatePresence>
          </div>

          <ol className="space-y-3">
            {STEPS.map((st, i) => {
              const on = i === active;
              return (
                <li key={st.title}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={on ? "step" : undefined}
                    className="relative flex w-full items-start gap-5 rounded-2xl py-4 pl-6 pr-2 text-left"
                  >
                    <span aria-hidden className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-neutral-200" />
                    {on && (
                      <motion.span
                        key={active}
                        aria-hidden
                        className="absolute inset-y-3 left-0 w-0.5 origin-top rounded-full bg-neutral-950"
                        initial={{ scaleY: reduce ? 1 : 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: reduce ? 0 : AUTO_MS / 1000, ease: "linear" }}
                      />
                    )}
                    <span className={`grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${on ? "bg-[#b4cc82]" : "bg-[#f6f6f6]"}`}>
                      <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-neutral-950" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                        {st.icon}
                      </svg>
                    </span>
                    <span className={`transition-opacity duration-300 ${on ? "opacity-100" : "opacity-60"}`}>
                      <span className="block font-display text-2xl leading-tight text-neutral-950">{st.title}</span>
                      <span className="mt-1.5 block max-w-[40ch] text-[15px] leading-relaxed text-neutral-600">{st.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
