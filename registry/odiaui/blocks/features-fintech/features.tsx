"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { SplitText } from "@/components/motion/split-text";
import { TLink } from "@/components/motion/page-transition";
import { PhoneMockup, type PhoneFeatureScreen } from "@/components/hero-fintech/phone-mockup";

const EASE = [0.22, 1, 0.36, 1] as const;

const Icon = ({ children }: { children: ReactNode }) => (
  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white shadow-[0_1px_3px_rgb(0_0_0/0.1)]">
    <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-[#27401f]" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  </span>
);

const LIST = [
  { icon: <><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></>, t: "Settlement in seconds", d: "IMPS and UPI payouts land in about 1.4 seconds." },
  { icon: <><path d="M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3" /><path d="M18 3v4h-4M6 21v-4h4" /></>, t: "Payroll on autopilot", d: "TDS, approvals and payslips run on a schedule." },
  { icon: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 10h18" /></>, t: "Cards with caps", d: "A virtual card per vendor, frozen in one tap." },
];

const SEARCH_ROWS = [
  "Kaveri Logistics · IMPS · ₹18,500",
  "Cloud Infra · NEFT · ₹95,000",
  "Apex Studio · UPI · ₹24,000",
  "Peakline Design · UPI · ₹65,000",
];

function SearchCard() {
  return (
    <div className="relative flex min-h-[380px] flex-col overflow-hidden rounded-[28px] bg-[#13200e] p-7 text-white">
      <h3 className="text-[28px] leading-[1.1] !text-white">Find any payment, fast</h3>
      <p className="mt-2 max-w-[32ch] text-[15px] leading-relaxed text-white/60">Search by vendor, amount or UTR across every account.</p>
      <div className="relative mt-auto">
        <ul aria-hidden className="space-y-2.5 opacity-30">
          {SEARCH_ROWS.map((r) => (
            <li key={r} className="rounded-xl bg-white/10 px-4 py-3 text-sm">{r}</li>
          ))}
        </ul>
        <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between rounded-full bg-white py-2 pl-6 pr-2 text-[15px] text-neutral-800 shadow-[0_10px_30px_rgb(0_0_0/0.35)]">
          Search across 50k+ payments
          <span className="grid size-10 place-items-center rounded-full bg-neutral-950">
            <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-none stroke-white" strokeWidth={2} strokeLinecap="round">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4 4" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

function CashCard() {
  const rows = [
    ["Total balance", "₹28,90,000"],
    ["Today’s inflow", "+₹1,48,000"],
    ["Runway", "18.4 months"],
    ["Reserve yield", "6.4% APY"],
  ];
  return (
    <div className="relative flex min-h-[380px] flex-col overflow-hidden rounded-[28px] bg-[#3d5a2a] p-7 text-white">
      <h3 className="text-[28px] leading-[1.1] !text-white">See your cash position</h3>
      <p className="mt-2 max-w-[32ch] text-[15px] leading-relaxed text-white/70">Balances, burn and yield across every bank account.</p>
      <div className="mt-auto rounded-2xl bg-white p-4 text-neutral-950 shadow-[0_14px_40px_rgb(0_0_0/0.25)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs">Cash position</p>
            <p className="font-display text-3xl leading-tight">₹28,90,000</p>
          </div>
          <svg aria-hidden viewBox="0 0 80 32" className="h-8 w-20">
            <motion.path
              d="M2 26L16 20 28 23 42 12 56 15 78 4"
              fill="none"
              stroke="#4f7036"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: EASE }}
            />
          </svg>
        </div>
        <dl className="mt-3 divide-y divide-black/[0.07] text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between py-2">
              <dt>{k}</dt>
              <dd className="font-medium text-neutral-950">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

const PEOPLE = [
  ["RM", 0, -105],
  ["AD", -125, -38],
  ["SR", 125, -38],
  ["KP", -78, 80],
  ["TS", 78, 80],
] as const;

function TeamCard() {
  return (
    <div className="relative flex min-h-[380px] flex-col overflow-hidden rounded-[28px] border border-black/[0.07] bg-white p-7">
      <h3 className="text-[28px] leading-[1.1]">Approvals the whole team can follow</h3>
      <p className="mt-2 max-w-[32ch] text-[15px] leading-relaxed">Route bills to the right person, with every decision on record.</p>
      <div className="relative mt-auto h-[220px]">
        <svg aria-hidden viewBox="-150 -125 300 250" className="absolute inset-0 size-full">
          {PEOPLE.map(([n, x, y]) => (
            <motion.line
              key={n}
              x1="0"
              y1="10"
              x2={x}
              y2={y}
              stroke="#bccf98"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE }}
            />
          ))}
        </svg>
        <div className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-[40%] place-items-center rounded-full bg-[#27401f] font-display text-lg text-white">
          You
        </div>
        {PEOPLE.map(([n, x, y], i) => (
          <div
            key={n}
            className="absolute left-1/2 top-1/2 grid size-11 place-items-center rounded-full border-2 border-white bg-[#d6e2bf] text-sm font-semibold text-[#27401f] shadow-sm"
            style={{ transform: `translate(calc(-50% + ${x * 0.9}px), calc(-50% + ${y * 0.8 + 10}px))` }}
          >
            {n}
            {i === 0 && <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-white bg-emerald-500" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Features({
  title = "Everything your finance team touches, in one place",
  description = "Payments, payroll, cards and reporting that share one set of rules, so nothing falls between tools.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section id="features" className="scroll-mt-24 px-5 pb-20 pt-6 md:pb-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <SplitText className="mx-auto max-w-[18ch] text-[40px] leading-[1.06] sm:text-[56px] sm:leading-[60px]">
            {title}
          </SplitText>
          <p className="mx-auto mt-5 max-w-[48ch] text-base leading-relaxed">{description}</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="relative grid overflow-hidden rounded-[28px] border border-black/[0.07] bg-[#f6f6f6] lg:col-span-3 lg:grid-cols-2">
            <div className="p-7 sm:p-10">
              <h3 className="max-w-[16ch] text-[34px] leading-[1.08] sm:text-[44px]">Become the calmest team in the room</h3>
              <p className="mt-4 max-w-[44ch] text-base leading-relaxed">
                Choose how money moves and let Dunepay handle the follow-through. Your plan stays on track without another spreadsheet.
              </p>
              <ul className="mt-8 space-y-5">
                {LIST.map((l) => (
                  <li key={l.t} className="flex items-center gap-4">
                    <Icon>{l.icon}</Icon>
                    <div>
                      <p className="font-medium text-neutral-950">{l.t}</p>
                      <p className="text-sm">{l.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <TLink
                href="/contact"
                className="mt-10 inline-flex h-12 items-center rounded-full bg-neutral-950 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#27401f]"
              >
                Get a demo
              </TLink>
            </div>
            <div className="relative hidden min-h-[460px] overflow-hidden lg:block">
              <div className="absolute left-[8%] top-12 origin-top-left -rotate-[12deg] scale-[.62]">
                <PhoneMockup variant="payroll" />
              </div>
              <div className="absolute left-[52%] top-0 origin-top-left -rotate-[12deg] scale-[.62]">
                <PhoneMockup variant="overview" />
              </div>
            </div>
          </div>

          <SearchCard />
          <CashCard />
          <TeamCard />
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
}: {
  label: string;
  color: string;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <span>
      <button
        type="button"
        aria-pressed={active}
        onClick={onSelect}
        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors duration-300 sm:text-sm ${
          active
            ? "border-white/40 bg-white text-neutral-950"
            : "border-white/10 bg-white/[0.07] text-white hover:border-white/25 hover:bg-white/[0.12]"
        }`}
      >
        <span className="size-2.5 shrink-0 rounded-full" style={{ background: color }} />
        {label}
      </button>
    </span>
  );
}

export function FeatureOrbit({
  badge = "",
  title = "A calmer way to move money",
  description = "Dunepay makes business finance natural and effortless. Pay, invoice, and track everything from one calm place without switching tools.",
}: {
  badge?: string;
  title?: string;
  description?: string;
}) {
  const [selected, setSelected] = useState<string>("Payroll");

  return (
    <section id="how" className="scroll-mt-24 bg-white px-5 pb-16 md:pb-24">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[28px] bg-neutral-950 px-5 pt-16 text-white sm:rounded-[36px] md:pt-20">
        <div className="text-center">
          {badge && <p className="text-sm font-medium text-[#97b16f]">{badge}</p>}
          <SplitText className="mx-auto mb-5 mt-3 max-w-[18ch] text-[40px] leading-[1.04] tracking-[-0.01em] !text-white sm:text-6xl">
            {title}
          </SplitText>
          <p className="mx-auto max-w-[48ch] text-base leading-relaxed text-white/65 sm:text-lg">{description}</p>
          <p className="mx-auto mt-5 min-h-12 max-w-[52ch] text-sm leading-relaxed text-[#d6e2bf] sm:text-[15px]">
            <strong className="font-semibold text-white">{selected}:</strong> {ORBIT_ITEMS[selected]?.detail}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-2 lg:hidden">
          {[...LEFT, ...RIGHT].map((label) => (
            <Chip
              key={label}
              label={label}
              color={ORBIT_ITEMS[label].color}
              active={selected === label}
              onSelect={() => setSelected(label)}
            />
          ))}
        </div>

        <div className="relative mx-auto mt-9 h-[255px] overflow-hidden sm:h-[290px] lg:h-[310px]">
          <div className="absolute left-1/2 top-0 origin-top -translate-x-1/2 scale-[.72] sm:scale-[.82] lg:scale-[.88]">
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
                />
                <span className="h-px w-5 bg-white/25 xl:w-8" />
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
                />
                <span className="h-px w-5 bg-white/25 xl:w-8" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
