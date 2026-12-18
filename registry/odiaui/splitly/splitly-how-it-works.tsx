"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { FaApple, FaHeart, FaPlane, FaSuitcase, FaUtensils } from "react-icons/fa";
import { art } from "./splitly-art";
import { ClipIn, EASE, useReveal } from "./splitly-motion";

export type SplitlyHowItWorksProps = {
  /** Demo portraits (swap for your own, e.g. "/people/anna.png") */
  personA?: string;
  personB?: string;
  /** Optional cover photos for the step 1 cards. Leave empty to use the built-in artwork. */
  tripImage?: string;
  coupleImage?: string;
  className?: string;
};

export type HowItWorksProps = SplitlyHowItWorksProps;

const SHADOW = "shadow-[0_1px_2px_rgba(60,45,30,.05),0_10px_24px_rgba(60,45,30,.08)]";

export function SplitlyHowItWorks({
  personA = art.personA,
  personB = art.personB,
  tripImage,
  coupleImage,
  className = "",
}: SplitlyHowItWorksProps) {
  const steps = [
    {
      n: 1,
      title: "Create a group",
      text: "For shared expenses as a couple, your next trip or any group.",
      art: <GroupArt personA={personA} personB={personB} tripImage={tripImage} coupleImage={coupleImage} />,
    },
    {
      n: 2,
      title: "Log each expense",
      text: "Type it, say it or photograph the receipt. Then choose how to split it.",
      art: <ExpenseArt />,
    },
    {
      n: 3,
      title: "Settle up",
      text: "The app does the math and shows who owes whom.",
      art: <SettleArt personA={personA} personB={personB} />,
    },
  ];

  const perks = [
    { label: "75 currencies", icon: <CoinIcon /> },
    { label: "Works offline", icon: <OfflineIcon /> },
    { label: "Free to get started", icon: <SparkIcon /> },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="how-it-works"
        aria-labelledby="how-title"
        className={`section-y bg-white text-ink antialiased ${className}`}
      >
        <h2 id="how-title" className="sr-only">
          How it works
        </h2>

        <div className="page-container">
          <ClipIn>
            {/* folder tab */}
            <div className="type-small ml-3 flex h-9 w-fit items-center gap-2 rounded-t-2xl bg-surface px-4 text-sub md:ml-7">
              <svg width="14" height="14" viewBox="0 0 22 22" aria-hidden>
                <rect width="22" height="22" rx="6" fill="#ef6a45" />
                <path d="M11 4.5a6.5 6.5 0 1 0 0 13z" fill="#fff" />
              </svg>
              <span>
                Everything organized in <b className="font-semibold text-ink">3 steps</b>
              </span>
            </div>

            {/* card */}
            <ol className="grid grid-cols-1 overflow-hidden rounded-[2rem] bg-surface md:grid-cols-3 md:rounded-tl-none">
              {steps.map((s) => (
                <li
                  key={s.n}
                  className="flex flex-col p-6 max-md:border-b max-md:border-hairline max-md:last:border-b-0 md:border-l md:border-hairline md:p-8 md:first:border-l-0"
                >
                  <span className="type-label grid size-9 place-items-center rounded-full bg-surface-2">
                    {s.n}
                  </span>
                  <div className="grid h-[170px] place-items-center">{s.art}</div>
                  <h3 className="type-h3 mt-2">{s.title}</h3>
                  <p className="type-body mt-2 text-sub">{s.text}</p>
                </li>
              ))}
            </ol>
          </ClipIn>

          {/* perks */}
          <ul className="type-label mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sub">
            {perks.map((p) => (
              <li key={p.label} className="flex items-center gap-2">
                {p.icon}
                {p.label}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}

export { SplitlyHowItWorks as HowItWorks };
export default SplitlyHowItWorks;

/* ------------------------------------------------------------------ */
/* Step 1: two group cards deal out from a stack                        */
/* ------------------------------------------------------------------ */
function GroupArt({
  personA,
  personB,
  tripImage,
  coupleImage,
}: {
  personA: string;
  personB: string;
  tripImage?: string;
  coupleImage?: string;
}) {
  const { ref, show } = useReveal("-12% 0px");

  return (
    <div ref={ref} className="relative h-[130px] w-[220px]">
      <motion.div
        className="absolute left-[14px] top-[8px] origin-center"
        initial={{ rotate: 0, x: 38, y: 10 }}
        animate={show ? { rotate: -9, x: 0, y: 0 } : undefined}
        transition={{ duration: 1, delay: 0.15, ease: EASE.out }}
      >
        <div className={`relative h-[76px] w-[100px] overflow-hidden rounded-[10px] bg-accent ${SHADOW}`}>
          {tripImage ? (
            <img src={tripImage} alt="" draggable={false} className="size-full object-cover" />
          ) : (
            <FaPlane className="absolute -right-1 bottom-0 size-14 -rotate-12 text-white/45" />
          )}
          <span className="type-micro absolute left-2 top-2 flex items-center gap-1 text-white">
            <FaSuitcase className="size-2.5" />
            Trip
          </span>
        </div>
      </motion.div>

      <motion.div
        className="absolute left-[92px] top-[38px] origin-center"
        initial={{ rotate: 0, x: -38, y: -10 }}
        animate={show ? { rotate: 5, x: 0, y: 0 } : undefined}
        transition={{ duration: 1, delay: 0.3, ease: EASE.out }}
      >
        <div className={`relative flex h-[76px] w-[100px] overflow-hidden rounded-[10px] bg-surface-2 ring-2 ring-white ${SHADOW}`}>
          {coupleImage ? (
            <img src={coupleImage} alt="" draggable={false} className="size-full object-cover" />
          ) : (
            <>
              <img src={personA} alt="" draggable={false} className="h-full w-1/2 object-cover" />
              <img src={personB} alt="" draggable={false} className="h-full w-1/2 object-cover" />
            </>
          )}
          <span className="type-micro absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded bg-black/55 px-1.5 py-1 text-white">
            <FaHeart className="size-2.5" />
            Couple
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step 2: expenses are added one after the other                       */
/* ------------------------------------------------------------------ */
function ExpenseArt() {
  const { ref, show } = useReveal("-12% 0px");

  return (
    <div
      ref={ref}
      className={`w-[248px] divide-y divide-hairline overflow-hidden rounded-2xl bg-white ${SHADOW}`}
    >
      <ExpenseRow
        show={show}
        delay={0.2}
        icon={
          <span className="grid size-[30px] place-items-center rounded-full bg-ink text-white">
            <FaApple className="size-3.5" />
          </span>
        }
        name="Apple TV"
        sub="Olivia paid US$ 29,90"
        dot="bg-neg"
        amount="US$ 14,95"
      />
      <ExpenseRow
        show={show}
        delay={0.45}
        icon={
          <span className="grid size-[30px] place-items-center rounded-full bg-accent text-white">
            <FaUtensils className="size-3" />
          </span>
        }
        name="Bob's Food"
        sub="You paid US$ 180"
        dot="bg-pos"
        amount="US$ 90"
      />
    </div>
  );
}

function ExpenseRow({
  icon,
  name,
  sub,
  dot,
  amount,
  delay,
  show,
}: {
  icon: ReactNode;
  name: string;
  sub: string;
  dot: string;
  amount: string;
  delay: number;
  show: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={show ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.8, delay, ease: EASE.out }}
      className="flex items-center gap-2.5 px-3 py-2.5"
    >
      {icon}
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold leading-tight">{name}</p>
        <p className="mt-1 truncate text-[10px] leading-none text-mute">{sub}</p>
      </div>
      <div className="text-right">
        <p className="flex items-center justify-end gap-1 text-[10px] leading-none text-mute">
          Lent <i className={`size-1.5 rounded-full ${dot}`} />
        </p>
        <p className="mt-1 text-[13px] font-semibold leading-tight tabular-nums">{amount}</p>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Step 3: two people meet, a coin travels between them while visible   */
/* ------------------------------------------------------------------ */
function SettleArt({ personA, personB }: { personA: string; personB: string }) {
  const { ref, show } = useReveal("-12% 0px");

  return (
    <div ref={ref} className="relative h-[100px] w-[236px]">
      <Tile src={personA} show={show} from={-26} className="left-1 top-3 -rotate-[8deg]" />
      <Tile src={personB} show={show} from={26} className="right-1 top-3 rotate-[8deg]" />

      {/* connector */}
      <i className="absolute left-[78px] top-[47px] w-[24px] border-t border-dashed border-accent-bright" />
      <i className="absolute right-[78px] top-[47px] w-[24px] border-t border-dashed border-accent-bright" />
      <motion.i
        className="absolute top-[45px] size-[5px] rounded-full bg-accent"
        style={{ left: 78 }}
        initial={{ opacity: 0 }}
        animate={show ? { x: [0, 80, 80], opacity: [0, 1, 0] } : undefined}
        transition={{ duration: 2.4, repeat: Infinity, ease: EASE.inOut, delay: 1 }}
      />

      <span className="absolute left-1/2 top-[30px] grid size-9 -translate-x-1/2 place-items-center rounded-full bg-accent-bright">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 9h15l-4-4M20 15H5l4 4" />
        </svg>
      </span>
    </div>
  );
}

function Tile({
  src,
  className,
  from,
  show,
}: {
  src: string;
  className: string;
  from: number;
  show: boolean;
}) {
  return (
    <motion.div
      initial={{ x: from, opacity: 0 }}
      animate={show ? { x: 0, opacity: 1 } : undefined}
      transition={{ duration: 1, delay: 0.1, ease: EASE.out }}
      className={`absolute ${className}`}
    >
      <div className={`size-[72px] overflow-hidden rounded-[18px] border-[3px] border-white bg-surface-2 ${SHADOW}`}>
        <img src={src} alt="" draggable={false} className="size-full object-cover" />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Perk icons                                                           */
/* ------------------------------------------------------------------ */
const ICON = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function CoinIcon() {
  return (
    <svg {...ICON}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M14.8 9.2c-.4-.9-1.4-1.4-2.8-1.4-1.6 0-2.7.8-2.7 1.9 0 2.7 5.6 1.3 5.6 4 0 1.1-1.2 1.9-2.9 1.9-1.4 0-2.5-.6-2.9-1.5M12 6v1.8M12 16.2V18" />
    </svg>
  );
}
function OfflineIcon() {
  return (
    <svg {...ICON}>
      <path d="M2 8.8a15 15 0 0 1 4.2-2.4M22 8.8a15 15 0 0 0-8.5-3.7M5 12.5a10 10 0 0 1 3.4-2M19 12.5a10 10 0 0 0-3.2-1.9M8.5 16a5 5 0 0 1 2.2-1.2M15.5 16a5 5 0 0 0-1-.7" />
      <circle cx="12" cy="19" r=".6" fill="currentColor" />
      <path d="M3 3l18 18" />
    </svg>
  );
}
function SparkIcon() {
  return (
    <svg {...ICON}>
      <path d="M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z" />
    </svg>
  );
}
