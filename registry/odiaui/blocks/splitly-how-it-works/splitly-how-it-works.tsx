"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { FaApple, FaHeart, FaPlane, FaSuitcase, FaUtensils } from "react-icons/fa";

export type SplitlyHowItWorksProps = {
  /** Demo portraits (swap for your own PNGs, e.g. "/people/anna.png") */
  personA?: string;
  personB?: string;
  /** Optional cover photos for the step 1 cards. Leave empty to use the built-in artwork. */
  tripImage?: string;
  coupleImage?: string;
  className?: string;
};

export type HowItWorksProps = SplitlyHowItWorksProps;

const float = (delay = 0, amount = 5) => ({
  animate: { y: [0, -amount, 0] },
  transition: { duration: 5, delay, repeat: Infinity, ease: "easeInOut" as const },
});

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] as const },
});

export function SplitlyHowItWorks({
  personA = "https://randomuser.me/api/portraits/women/65.jpg",
  personB = "https://randomuser.me/api/portraits/men/32.jpg",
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
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap" />
      <section
        className={`relative w-full bg-linear-to-b from-[#ebebe6] via-[#f2f2f0] to-white px-3 pb-24 pt-24 font-['Figtree',system-ui,sans-serif] text-(--ink) antialiased [--ink:#121211] [--mute:#8b8b89] [--sub:#666665] md:px-6 md:pb-32 md:pt-[127px] ${className}`}
      >
        <div className="mx-auto w-full max-w-241">
          {/* folder tab */}
          <motion.div
            {...enter(0)}
            className="ml-3 flex h-8 w-fit items-center gap-2 rounded-t-2xl bg-[#f1f1ef] px-4 text-[13.5px] text-[#555] md:ml-[27px]"
          >
            <svg width="14" height="14" viewBox="0 0 40 34" aria-hidden>
              <path d="M2 4 L38 4 L38 14 L20 30 L2 14 Z" fill="#f2845a" />
              <path d="M8 6 L32 6 L20 24Z" fill="#d9482f" />
            </svg>
            <span>
              Everything organized in <b className="font-semibold text-(--ink)">3 steps</b> :
            </span>
          </motion.div>

          {/* card */}
          <motion.div
            {...enter(0.1)}
            className="grid grid-cols-1 overflow-hidden rounded-[32px] bg-white shadow-[0_1px_2px_rgba(0,0,0,.03),0_18px_50px_rgba(0,0,0,.05)] md:grid-cols-3 md:rounded-tl-none"
          >
            {steps.map((s, i) => (
              <motion.article
                key={s.n}
                {...enter(0.2 + i * 0.12)}
                className="flex flex-col p-6 max-md:border-b max-md:border-black/6 max-md:last:border-b-0 md:border-l md:border-black/6 md:first:border-l-0"
              >
                <span className="grid size-[34px] place-items-center rounded-full bg-[#ebebe8] text-[16px] font-medium">{s.n}</span>
                <div className="grid h-[155px] place-items-center">{s.art}</div>
                <h3 className="mt-2 text-[17px] font-semibold leading-tight">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-5 text-(--sub)">{s.text}</p>
              </motion.article>
            ))}
          </motion.div>

          {/* perks */}
          <motion.ul
            {...enter(0.5)}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[15px] text-[#555]"
          >
            {perks.map((p) => (
              <li key={p.label} className="flex items-center gap-2">
                {p.icon}
                {p.label}
              </li>
            ))}
          </motion.ul>
        </div>
      </section>
    </MotionConfig>
  );
}

export { SplitlyHowItWorks as HowItWorks };
export default SplitlyHowItWorks;

/* ------------------------------------------------------------------ */
/* Step 1: stacked Trip / Couple cards                                  */
/* ------------------------------------------------------------------ */
function GroupArt({ personA, personB, tripImage, coupleImage }: { personA: string; personB: string; tripImage?: string; coupleImage?: string }) {
  return (
    <div className="relative h-[130px] w-[220px]">
      <motion.div
        {...float(0, 5)}
        className="absolute left-[14px] top-[8px] origin-center -rotate-[9deg]"
      >
        <div className="relative h-[76px] w-[100px] overflow-hidden rounded-[10px] bg-linear-135 from-[#ffb48a] to-[#f06a3e] shadow-[0_12px_26px_rgba(240,106,62,.28)]">
          {tripImage ? (
            <img src={tripImage} alt="" draggable={false} className="size-full object-cover" />
          ) : (
            <FaPlane className="absolute -right-1 bottom-0 size-14 -rotate-12 text-white/70" />
          )}
          <span className="absolute left-2 top-1.5 flex items-center gap-1 text-[11px] font-semibold text-white">
            <FaSuitcase className="size-2.5" />
            Trip
          </span>
        </div>
      </motion.div>

      <motion.div
        {...float(1.2, 4)}
        className="absolute left-[92px] top-[38px] origin-center rotate-[5deg]"
      >
        <div className="relative flex h-[76px] w-[100px] overflow-hidden rounded-[10px] bg-[#c9a48c] shadow-[0_14px_28px_rgba(0,0,0,.2)] ring-2 ring-white">
          {coupleImage ? (
            <img src={coupleImage} alt="" draggable={false} className="size-full object-cover" />
          ) : (
            <>
              <img src={personA} alt="" draggable={false} className="h-full w-1/2 object-cover" />
              <img src={personB} alt="" draggable={false} className="h-full w-1/2 object-cover" />
            </>
          )}
          <span className="absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-black/45 to-transparent" />
          <span className="absolute bottom-1.5 left-2 flex items-center gap-1 text-[11px] font-semibold text-white">
            <FaHeart className="size-2.5" />
            Couple
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Step 2: expense list                                                 */
/* ------------------------------------------------------------------ */
function ExpenseArt() {
  return (
    <div className="w-[244px] divide-y divide-black/5 overflow-hidden rounded-[14px] bg-[#f6f6f4] shadow-[0_0_0_1px_rgba(0,0,0,.03),0_10px_26px_rgba(0,0,0,.07)]">
      <ExpenseRow
        delay={0.5}
        icon={
          <span className="grid size-[30px] place-items-center rounded-full bg-black text-white">
            <FaApple className="size-3.5" />
          </span>
        }
        name="Apple TV"
        sub="Olivia M. paid US$ 29,90"
        dot="bg-[#ff4d4d]"
        amount="US$ 14,95"
      />
      <ExpenseRow
        delay={0.75}
        icon={
          <span className="grid size-[30px] place-items-center rounded-full bg-[#ffb81c] text-white">
            <FaUtensils className="size-3" />
          </span>
        }
        name="Bob's Food"
        sub="You paid US$ 180"
        dot="bg-[#34c759]"
        amount="US$ 90"
      />
    </div>
  );
}

function ExpenseRow({ icon, name, sub, dot, amount, delay }: { icon: ReactNode; name: string; sub: string; dot: string; amount: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -14 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className="flex items-center gap-2.5 px-2.5 py-2"
    >
      {icon}
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-semibold leading-tight">{name}</p>
        <p className="mt-0.5 truncate text-[9px] leading-none text-(--mute)">{sub}</p>
      </div>
      <div className="text-right">
        <p className="flex items-center justify-end gap-1 text-[9px] leading-none text-(--mute)">
          Lent <i className={`size-1 rounded-full ${dot}`} />
        </p>
        <p className="mt-1 text-[12.5px] font-semibold leading-tight">{amount}</p>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Step 3: two people + swap                                            */
/* ------------------------------------------------------------------ */
function SettleArt({ personA, personB }: { personA: string; personB: string }) {
  return (
    <div className="relative h-[100px] w-[236px]">
      <Tile src={personA} className="left-1 top-3 -rotate-[8deg]" delay={0} />
      <Tile src={personB} className="right-1 top-3 rotate-[8deg]" delay={1.4} />

      {/* connector */}
      <i className="absolute left-[78px] top-[47px] w-[24px] border-t border-dashed border-[#f0a58a]" />
      <i className="absolute right-[78px] top-[47px] w-[24px] border-t border-dashed border-[#f0a58a]" />
      <motion.i
        className="absolute top-[45px] size-[5px] rounded-full bg-[#ef6a45]"
        style={{ left: 78 }}
        animate={{ x: [0, 80, 80], opacity: [0, 1, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <i className="absolute right-[72px] top-[45px] size-[5px] rounded-full bg-[#ef6a45]" />

      <motion.span
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-[30px] grid size-[36px] -translate-x-1/2 place-items-center rounded-full bg-linear-to-b from-[#ff8c5e] to-[#ef6a45] shadow-[0_8px_18px_rgba(239,106,69,.4)]"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9h15l-4-4M20 15H5l4 4" />
        </svg>
      </motion.span>
    </div>
  );
}

function Tile({ src, className, delay }: { src: string; className: string; delay: number }) {
  return (
    <motion.div {...float(delay, 4)} className={`absolute ${className}`}>
      <div className="size-[72px] overflow-hidden rounded-[18px] border-[3px] border-white bg-[#ddd] shadow-[0_10px_22px_rgba(0,0,0,.18)]">
        <img src={src} alt="" draggable={false} className="size-full object-cover" />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Perk icons                                                           */
/* ------------------------------------------------------------------ */
function CoinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M14.8 9.2c-.4-.9-1.4-1.4-2.8-1.4-1.6 0-2.7.8-2.7 1.9 0 2.7 5.6 1.3 5.6 4 0 1.1-1.2 1.9-2.9 1.9-1.4 0-2.5-.6-2.9-1.5M12 6v1.8M12 16.2V18" />
    </svg>
  );
}
function OfflineIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 8.8a15 15 0 0 1 4.2-2.4M22 8.8a15 15 0 0 0-8.5-3.7M5 12.5a10 10 0 0 1 3.4-2M19 12.5a10 10 0 0 0-3.2-1.9M8.5 16a5 5 0 0 1 2.2-1.2M15.5 16a5 5 0 0 0-1-.7" />
      <circle cx="12" cy="19" r=".6" fill="#666" />
      <path d="M3 3l18 18" />
    </svg>
  );
}
function SparkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z" />
    </svg>
  );
}
