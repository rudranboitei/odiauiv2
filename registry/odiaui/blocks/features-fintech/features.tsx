"use client";

import { AnimatePresence, animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PhoneMockup, type PhoneFeatureScreen } from "../hero-fintech/phone-mockup";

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

const SPEND_MODES = [
  { key: "Top up", label: "Available balance", amount: 500000 },
  { key: "Transfer", label: "Daily transfer limit", amount: 250000 },
  { key: "Exchange", label: "USD reserve account", amount: 185000 },
] as const;

function SpendCard() {
  const [modeIndex, setModeIndex] = useState(0);
  const current = SPEND_MODES[modeIndex];
  return (
    <Card className="min-h-[480px] justify-between gap-6 lg:col-span-2 lg:row-span-2">
      <div className={`relative mx-auto h-[320px] w-full max-w-[260px] shrink-0 sm:h-[340px] ${fade}`}>
        <div className="h-full rounded-t-[36px] border-[7px] border-b-0 border-neutral-950 bg-white p-3 pt-5 text-left">
          <div className="mb-3 flex items-center justify-between px-1 text-[13px] font-semibold">
            Dunepay
            <span className="size-2 rounded-full bg-emerald-500" />
          </div>
          <div className="rounded-2xl border border-black/[0.08] bg-[#eef3e2]/45 p-3">
            <div className="text-[11px] text-neutral-600">{current.label}</div>
            <div className="text-2xl font-semibold tracking-tight text-neutral-950 tabular-nums">
              {modeIndex === 0 ? <CountUp to={current.amount} /> : `₹${current.amount.toLocaleString("en-IN")}`}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5 text-[10px] font-medium">
              {SPEND_MODES.map((m, idx) => (
                <button
                  key={m.key}
                  type="button"
                  aria-pressed={idx === modeIndex}
                  onClick={() => setModeIndex(idx)}
                  className={`rounded-full border px-2.5 py-1 transition-colors ${
                    idx === modeIndex
                      ? "border-neutral-950 bg-neutral-950 text-white"
                      : "border-black/10 bg-white text-neutral-800 hover:border-black/25"
                  }`}
                >
                  {m.key}
                </button>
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
  const [checked, setChecked] = useState<boolean[]>([true, false, false]);
  const toggle = (idx: number) =>
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));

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
            <span className="rounded-full bg-[#eef3e2] px-2 py-0.5 text-[9px] font-medium text-[#27401f]">
              {checked.filter(Boolean).length}/{TODO.length} done
            </span>
          </div>
          {TODO.map((t, i) => {
            const done = checked[i];
            return (
              <button
                key={t}
                type="button"
                aria-pressed={done}
                onClick={() => toggle(i)}
                className="flex w-full items-center gap-2 border-t border-neutral-100 py-1.5 text-left"
              >
                <span
                  className={`grid size-3.5 shrink-0 place-items-center rounded-[4px] border transition-colors duration-200 ${
                    done ? "border-[#4f7036] bg-[#4f7036]" : "border-neutral-300 bg-white"
                  }`}
                >
                  <svg viewBox="0 0 12 12" className={`size-2.5 fill-none stroke-white transition-opacity ${done ? "opacity-100" : "opacity-0"}`} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 6.5l2.2 2L9.5 3.5" />
                  </svg>
                </span>
                <span className={`truncate transition-colors ${done ? "text-neutral-400 line-through" : "text-neutral-700"}`}>{t}</span>
              </button>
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
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#4f7036]">{eyebrow}</p>
          <h2 className="mx-auto mb-3 mt-3 max-w-2xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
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

/* ---------- Dark "orbit" section: phone with interactive feature labels ---------- */

const ORBIT_ITEMS: Record<string, { color: string; detail: string; screen: PhoneFeatureScreen }> = {
  Invoices: {
    color: "#97b16f",
    detail: "Send GST-compliant invoices with one-click UPI and NEFT payment links.",
    screen: {
      header: "Invoices",
      tag: "GST Billing · Dec 2026",
      amount: "₹3,42,000",
      subtitle: "6 invoices open · 2 paid today",
      listTitle: "Recent invoices",
      actionLabel: "New +",
      rows: [
        { title: "Orbitly Pvt Ltd", meta: "INV-1042 · Paid via UPI", amount: "₹48,000" },
        { title: "Kaveri Logistics", meta: "INV-1041 · Due in 3 days", amount: "₹92,500" },
      ],
    },
  },
  Payroll: {
    color: "#34d399",
    detail: "Schedule salaries, TDS deductions, and contractor payouts in under two minutes.",
    screen: {
      header: "Monthly Payroll",
      tag: "Dunepay Payroll · Run #24",
      amount: "₹12,40,000",
      subtitle: "28 team members · TDS calculated",
      listTitle: "Team payouts",
      actionLabel: "Run all",
      rows: [
        { title: "Riya Mohanty", meta: "Design Lead", amount: "₹84,000" },
        { title: "Arjun Das", meta: "Engineering", amount: "₹72,000" },
      ],
    },
  },
  Cards: {
    color: "#b4cc82",
    detail: "Issue physical and virtual corporate cards with per-vendor spend caps.",
    screen: {
      header: "Virtual Cards",
      tag: "Corporate Cards · 10 active",
      amount: "₹1,84,200",
      subtitle: "Spent of ₹5,00,000 monthly cap",
      listTitle: "Active cards",
      actionLabel: "Issue",
      rows: [
        { title: "AWS Cloud", meta: "•••• 4821 · Cap ₹2.5L", amount: "₹1,12,000" },
        { title: "Meta Ads", meta: "•••• 9014 · Cap ₹1.5L", amount: "₹72,200" },
      ],
    },
  },
  Transfers: {
    color: "#7d9a4f",
    detail: "Instant IMPS and RTGS payouts with zero reconciliation spreadsheets.",
    screen: {
      header: "Instant Transfers",
      tag: "IMPS & RTGS · 24/7 Rail",
      amount: "₹4,95,000",
      subtitle: "Median settlement: 1.4 seconds",
      listTitle: "Settled today",
      actionLabel: "Send",
      rows: [
        { title: "Apex Studio", meta: "IMPS · Settled in 1.4s", amount: "₹24,000" },
        { title: "Peakline Design", meta: "UPI · Settled in 1.1s", amount: "₹65,000" },
      ],
    },
  },
  Budgets: {
    color: "#6ee7b7",
    detail: "Set department limits and receive real-time alerts before overspending.",
    screen: {
      header: "Team Budgets",
      tag: "Q4 Guardrails · 4 teams",
      amount: "₹8,60,000",
      subtitle: "68% of quarterly budget left",
      listTitle: "Departments",
      actionLabel: "Edit",
      rows: [
        { title: "Engineering", meta: "₹2.1L of ₹4.0L used", amount: "52%" },
        { title: "Operations", meta: "₹1.4L of ₹2.5L used", amount: "56%" },
      ],
    },
  },
  Analytics: {
    color: "#86efac",
    detail: "Track cash runway, burn rate, and vendor spend across every account.",
    screen: {
      header: "Cash Runway",
      tag: "Treasury Overview",
      amount: "18.4 mo",
      subtitle: "Net burn down 12% vs last month",
      listTitle: "Accounts synced",
      actionLabel: "Export",
      rows: [
        { title: "HDFC Current", meta: "Primary operating rail", amount: "₹28,90,000" },
        { title: "Reserve Yield", meta: "+6.4% APY auto-sweep", amount: "₹1,15,600" },
      ],
    },
  },
  Approvals: {
    color: "#97b16f",
    detail: "Custom multi-step approval rules for invoices and card requests.",
    screen: {
      header: "Approvals",
      tag: "Maker-Checker Queue",
      amount: "2 pending",
      subtitle: "Bills above ₹25,000 require sign-off",
      listTitle: "Waiting review",
      actionLabel: "Approve",
      rows: [
        { title: "Vendor #409", meta: "Submitted by Arjun D.", amount: "₹42,000" },
        { title: "SaaS Renewal", meta: "Submitted by Riya M.", amount: "₹31,500" },
      ],
    },
  },
  Reports: {
    color: "#34d399",
    detail: "Export clean audit-ready ledgers straight into Tally or Zoho Books.",
    screen: {
      header: "Ledger Exports",
      tag: "Tally & Zoho Sync",
      amount: "100% synced",
      subtitle: "Last export 12 mins ago",
      listTitle: "Ready packs",
      actionLabel: "Download",
      rows: [
        { title: "Dec Daybook", meta: "148 entries · Categorized", amount: "CSV" },
        { title: "CA Audit Pack", meta: "Vouchers + UTR refs", amount: "PDF" },
      ],
    },
  },
  Payouts: {
    color: "#b4cc82",
    detail: "Batch-disburse vendor bills from a single CSV or ERP sync.",
    screen: {
      header: "Batch Payouts",
      tag: "Vendor Run · Batch #19",
      amount: "₹6,18,000",
      subtitle: "24 vendors · Auto-TDS applied",
      listTitle: "Batch queue",
      actionLabel: "Disburse",
      rows: [
        { title: "Fleet Hub South", meta: "IMPS · Verified GSTIN", amount: "₹1,80,000" },
        { title: "Cloud Infra", meta: "NEFT · Scheduled 4 PM", amount: "₹95,000" },
      ],
    },
  },
  Taxes: {
    color: "#a7f3d0",
    detail: "Automatic GST input credit matching and monthly TDS challans.",
    screen: {
      header: "GST & TDS",
      tag: "Compliance · Dec 2026",
      amount: "₹1,18,500",
      subtitle: "Form 26Q & GSTR-2B reconciled",
      listTitle: "Filings ready",
      actionLabel: "Challan",
      rows: [
        { title: "GSTR-2B Match", meta: "14/14 GSTINs verified", amount: "₹32,400" },
        { title: "TDS Sec 194J", meta: "Contractor deductions", amount: "₹86,100" },
      ],
    },
  },
};

const LEFT = ["Invoices", "Payroll", "Cards", "Transfers", "Budgets"] as const;
const RIGHT = ["Analytics", "Approvals", "Reports", "Payouts", "Taxes"] as const;
const OFFSET = [0, 20, 36, 20, 0];

function Chip({
  label,
  color,
  active,
  onSelect,
  i,
  dur = 0,
}: {
  label: string;
  color: string;
  active: boolean;
  onSelect: () => void;
  i: number;
  dur?: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: i * 0.06 }}
    >
      <motion.button
        type="button"
        aria-pressed={active}
        onClick={onSelect}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4.8 + dur, repeat: Infinity, ease: "easeInOut" }}
        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium backdrop-blur transition-colors sm:text-sm ${
          active
            ? "border-white/40 bg-white text-neutral-950"
            : "border-white/10 bg-white/[0.07] text-white hover:border-white/25 hover:bg-white/[0.12]"
        }`}
      >
        <span className="size-2.5 shrink-0 rounded-full" style={{ background: color }} />
        {label}
      </motion.button>
    </motion.span>
  );
}

export function FeatureOrbit({
  badge = "One app",
  title = "A calmer way to move money",
  description = "Dunepay makes business finance natural and effortless. Pay, invoice, and track everything from one calm place without switching tools.",
}: { badge?: string; title?: string; description?: string }) {
  const [selected, setSelected] = useState<string>("Payroll");

  return (
    <section id="how" className="scroll-mt-24 bg-white px-5 pb-16 md:pb-24">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] bg-neutral-950 bg-[radial-gradient(65%_45%_at_50%_0,#27401f_0,transparent_70%)] px-5 pt-16 text-white sm:rounded-[36px] md:pt-20">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#97b16f]">{badge}</p>
          <h2 className="mx-auto mb-4 mt-3 max-w-3xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto max-w-xl text-pretty text-sm leading-relaxed text-white/65 sm:text-base">{description}</p>
          <p className="mx-auto mt-4 min-h-5 max-w-lg text-xs text-[#d6e2bf] sm:text-sm">
            <strong className="font-semibold text-white">{selected}:</strong> {ORBIT_ITEMS[selected]?.detail}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-2 lg:hidden">
          {[...LEFT, ...RIGHT].map((label, i) => (
            <Chip
              key={label}
              label={label}
              color={ORBIT_ITEMS[label].color}
              active={selected === label}
              onSelect={() => setSelected(label)}
              i={i}
            />
          ))}
        </div>

        <div className="relative mx-auto mt-9 h-[255px] overflow-hidden sm:h-[290px] lg:h-[310px]">
          <div className="absolute left-1/2 top-0 origin-top -translate-x-1/2 scale-[.72] sm:scale-[.82] lg:scale-[.88] [mask-image:linear-gradient(#000_78%,transparent)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected}
                initial={{ opacity: 0.75, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.75, y: -6 }}
                transition={{ duration: 0.2, ease: EASE }}
              >
                <PhoneMockup variant="feature" feature={ORBIT_ITEMS[selected]?.screen} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="absolute right-[calc(50%+167px)] top-3 hidden flex-col items-end gap-3 lg:flex">
            {LEFT.map((label, i) => (
              <div key={label} className="flex items-center" style={{ marginRight: OFFSET[i] }}>
                <Chip
                  label={label}
                  color={ORBIT_ITEMS[label].color}
                  active={selected === label}
                  onSelect={() => setSelected(label)}
                  i={i}
                  dur={i * 0.4}
                />
                <span className="h-px w-5 bg-linear-to-r from-white/10 to-white/30 xl:w-8" />
              </div>
            ))}
          </div>
          <div className="absolute left-[calc(50%+167px)] top-3 hidden flex-col items-start gap-3 lg:flex">
            {RIGHT.map((label, i) => (
              <div key={label} className="flex flex-row-reverse items-center" style={{ marginLeft: OFFSET[i] }}>
                <Chip
                  label={label}
                  color={ORBIT_ITEMS[label].color}
                  active={selected === label}
                  onSelect={() => setSelected(label)}
                  i={i}
                  dur={i * 0.4}
                />
                <span className="h-px w-5 bg-linear-to-l from-white/10 to-white/30 xl:w-8" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
