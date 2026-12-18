"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { FaApple, FaGooglePlay } from "react-icons/fa";

export type InsideAppProps = {
  brand?: string;
  iosHref?: string;
  androidHref?: string;
  /** Demo photos, swap for your own PNGs */
  personA?: string;
  personB?: string;
  personC?: string;
  coverImage?: string;
  className?: string;
};

/* ================================================================== */
/* TOKENS: defined once, used everywhere                               */
/* ================================================================== */
/*
  Colour (all neutrals share one warm hue; three text colours only)
    --ink      primary text                       #121211  (17.9:1 on white)
    --sub      secondary text                     #5f5f5c  ( 6.3:1)
    --mute     tertiary text                      #6f6f6b  ( 5.1:1, 4.7:1 on --surface)
    --surface  tinted panel / app background      #f6f5f2
    --surface2 chips, tracks, dividers fill       #ebeae6
    --line     hairlines                          rgba(60,45,30,.1)
    --accent   filled buttons (white text 4.8:1)  #c9441d
    --accent-line  decorative progress line       #ef6a45
    --pos / --neg  status text (5.4:1 / 5.3:1)    #1f7a47 / #c4342f

  Type: section roles (site) and one separate scale for the app mock-up.
*/
const TOKENS =
  "[--ink:#121211] [--sub:#5f5f5c] [--mute:#6f6f6b] [--surface:#f6f5f2] [--surface2:#ebeae6] [--line:rgba(60,45,30,.1)] [--accent:#c9441d] [--accent-line:#ef6a45] [--pos:#1f7a47] [--neg:#c4342f]";

/* Section type roles (4 sizes, 2 weights) */
const T = {
  h2: "text-[clamp(1.75rem,1.2rem+1.9vw,2.25rem)] font-normal leading-[1.1] tracking-[-.03em] text-balance text-(--ink)",
  lead: "text-[1.0625rem] font-normal leading-[1.45] text-(--sub) text-pretty",
  label: "text-[1.0625rem] font-medium leading-6",
  small: "text-sm font-normal leading-[1.5] text-(--sub) text-pretty",
  micro: "text-[11px] font-normal leading-none",
} as const;

/* App mock-up type scale (5 sizes, 3 weights: 400 / 500 / 600) */
const U = {
  xs: "text-[9px] leading-[1.3]",
  sm: "text-[10.5px] leading-[1.3]",
  md: "text-[12px] leading-[1.3]",
  lg: "text-[15px] leading-[1.25] tracking-[-.01em]",
  num: "text-[22px] leading-[1.1] tracking-[-.02em] tabular-nums",
} as const;

const EASE_OUT = [0.2, 0.7, 0.2, 1] as const;
const DURATION = 6; // seconds each tab stays active

/* Eased scrim: many stops that follow an ease curve, never a 2-stop linear fade */
const EASE = [0, 0.013, 0.049, 0.104, 0.175, 0.259, 0.352, 0.45, 0.55, 0.648, 0.741, 0.825, 0.896, 0.951, 0.987, 1];
const scrim = (dir: "to top" | "to bottom", max: number) =>
  `linear-gradient(${dir}, ${EASE.map((a, i) => `rgba(32,22,14,${(a * max).toFixed(3)}) ${((i / (EASE.length - 1)) * 100).toFixed(1)}%`).join(",")})`;

/* Shadows are tinted with the warm neutral, never pure black */
const SHADOW_SM = "shadow-[0_1px_2px_rgba(60,45,30,.06)]";
const SHADOW_PHONE = "shadow-[0_0_0_1.5px_rgba(60,45,30,.35),0_2px_6px_rgba(60,45,30,.08),0_18px_40px_rgba(60,45,30,.1)]";

const ITEMS = [
  { id: "overview", label: "Overview", text: "See what you owe and what you are owed across every group, the moment you open the app." },
  { id: "groups", label: "Groups", text: "Keep trips, flats and couples in separate groups, each with its own members and running total." },
  { id: "expenses", label: "Add expenses", text: "Split equally, by percentage or by the exact amount for each person. The app calculates everything instantly." },
  { id: "balances", label: "Balances", text: "See who owes whom in the fewest payments, then settle up in a tap." },
] as const;

type Media = { a: string; b: string; c: string; cover: string };

/* ================================================================== */
/* Section                                                             */
/* ================================================================== */
export default function SplitlyInsideApp({
  brand = "Splitly",
  iosHref = "#",
  androidHref = "#",
  personA = "https://randomuser.me/api/portraits/women/65.jpg",
  personB = "https://randomuser.me/api/portraits/men/32.jpg",
  personC = "https://randomuser.me/api/portraits/women/12.jpg",
  coverImage = "https://picsum.photos/seed/splitly-puri/640/420",
  className = "",
}: InsideAppProps) {
  const uid = useId();
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const inView = useInView(gridRef, { margin: "-80px" });

  const [active, setActive] = useState(2);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const media: Media = { a: personA, b: personB, c: personC, cover: coverImage };
  const paused = hovered || focused || !inView || !!reduce;

  // Autoplay: one progress value drives the orange line. Pauses on hover, keyboard focus,
  // when off-screen, and never runs with reduced motion.
  const progress = useMotionValue(0);
  const controls = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    progress.set(reduce ? 1 : 0);
    if (reduce) return;
    const c = animate(progress, 1, {
      duration: DURATION,
      ease: "linear",
      onComplete: () => setActive((a) => (a + 1) % ITEMS.length),
    });
    controls.current = c;
    return () => c.stop();
  }, [active, reduce, progress]);

  useEffect(() => {
    if (paused) controls.current?.pause();
    else controls.current?.play();
  }, [paused, active]);

  const stores = [
    { small: "Download on the", label: "App Store", href: iosHref, icon: <FaApple /> },
    { small: "Get it on", label: "Google Play", href: androidHref, icon: <FaGooglePlay /> },
  ];

  const screens = [
    <OverviewScreen key="o" m={media} />,
    <GroupsScreen key="g" m={media} />,
    <ExpenseScreen key="e" m={media} />,
    <BalancesScreen key="b" m={media} />,
  ];

  return (
    <MotionConfig reducedMotion="user">
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&display=swap" />
      <section
        className={`w-full bg-white px-6 py-16 font-['Figtree',system-ui,sans-serif] text-(--ink) antialiased selection:bg-(--accent-line)/25 selection:text-(--ink) md:py-[104px] ${TOKENS} ${className}`}
      >
        <div
          ref={gridRef}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={() => setFocused(false)}
          className="mx-auto grid w-full max-w-[804px] gap-10 md:grid-cols-[278px_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-[100px]"
        >
          {/* heading + stores */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="min-w-0 md:col-start-1 md:row-start-1"
          >
            <h2 className={T.h2}>Inside the {brand} app.</h2>
            <p className={`mt-3 ${T.lead}`}>
              See how to log expenses, choose how to split them and track balances without doing the
              math manually.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {stores.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  className="flex h-11 items-center gap-2.5 whitespace-nowrap rounded-full bg-(--ink) pl-4 pr-5 text-white outline-offset-2 transition-colors duration-150 hover:bg-[#2c2a26] focus-visible:outline-2 focus-visible:outline-(--ink)"
                >
                  <span className="text-[22px] [&>svg]:size-[1em]" aria-hidden>{s.icon}</span>
                  <span className="flex flex-col text-left">
                    <small className={`${T.micro} opacity-90`}>{s.small}</small>
                    <b className="mt-[3px] text-[1.0625rem] font-semibold leading-none">{s.label}</b>
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* phone panel (decorative, the accordion text carries the meaning) */}
          <div
            aria-hidden
            className="relative h-[620px] min-w-0 overflow-hidden rounded-[40px] bg-(--surface) md:col-start-2 md:row-span-2 md:row-start-1 md:h-[666px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT }}
              className="absolute left-1/2 top-[66px] -ml-[128px]"
            >
              <Phone>
                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    className="absolute inset-0"
                  >
                    {screens[active]}
                  </motion.div>
                </AnimatePresence>
              </Phone>
            </motion.div>
          </div>

          {/* accordion */}
          <ul className="min-w-0 md:col-start-1 md:row-start-2 md:self-end">
            {ITEMS.map((item, i) => {
              const open = i === active;
              const btnId = `${uid}-tab-${i}`;
              const panelId = `${uid}-panel-${i}`;
              return (
                <motion.li
                  key={item.id}
                  layout="position"
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="relative border-t border-(--line)"
                >
                  {open && (
                    <motion.i
                      key={`bar-${active}`}
                      aria-hidden
                      style={{ scaleX: progress }}
                      className="absolute -top-px left-0 h-[1.5px] w-full origin-left bg-(--accent-line)"
                    />
                  )}
                  <h3 className="m-0">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setActive(i)}
                      className={`flex min-h-11 w-full items-center whitespace-nowrap rounded-md text-left outline-offset-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-(--ink) ${T.label} ${open ? "text-(--ink)" : "text-(--sub) hover:text-(--ink)"}`}
                    >
                      {item.label}
                    </button>
                  </h3>
                  <div id={panelId} role="region" aria-labelledby={btnId} hidden={!open}>
                    {open && (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.05, ease: EASE_OUT }}
                        className={`pb-4 ${T.small}`}
                      >
                        {item.text}
                      </motion.p>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}

export { SplitlyInsideApp };

/* ================================================================== */
/* Icons: one set, one stroke width                                    */
/* ================================================================== */
const PATHS = {
  close: "M6 6l12 12M18 6L6 18",
  check: "M5 12.5l4.5 4.5L19 7.5",
  back: "M19 12H5m6-6l-6 6 6 6",
  sliders: "M4 8h9M17 8h3M4 16h3M11 16h9M15 5v6M9 13v6",
  scan: "M4 9V7a3 3 0 0 1 3-3h2M15 4h2a3 3 0 0 1 3 3v2M20 15v2a3 3 0 0 1-3 3h-2M9 20H7a3 3 0 0 1-3-3v-2M8 12h8",
  calendar: "M5 6h14v13H5zM5 10h14M9 4v4M15 4v4",
  repeat: "M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4",
  note: "M5 5h14v10l-4 4H5zM15 19v-4h4",
  food: "M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10",
  percent: "M6 18L18 6M8 6.5a1.5 1.5 0 1 0 .01 0M16 15.5a1.5 1.5 0 1 0 .01 0",
  equal: "M12 3a9 9 0 1 0 .01 0M6 18L18 6",
  right: "M9 6l6 6-6 6",
  up: "M6 15l6-6 6 6",
  bed: "M3 18V7M3 13h18v5M21 13v-1a3 3 0 0 0-3-3h-7v4",
  fish: "M4 12c3-5 9-6 14-2l3-2v8l-3-2c-5 4-11 3-14-2zM15 11h.01",
  car: "M5 16l1.5-5.5A2 2 0 0 1 8.4 9h7.2a2 2 0 0 1 1.9 1.5L19 16M4 16h16v3H4zM7 19v1M17 19v1",
  landmark: "M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18",
  plus: "M12 5v14M5 12h14",
} as const;

function Ic({ n, className = "size-3" }: { n: keyof typeof PATHS; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={PATHS[n]} />
    </svg>
  );
}

function Photo({ src, size, className = "" }: { src: string; size: number; className?: string }) {
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      draggable={false}
      className={`shrink-0 object-cover outline-1 -outline-offset-1 outline-black/10 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

/* ================================================================== */
/* Phone frame (256 x 528)                                             */
/* ================================================================== */
function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-[528px] w-[256px]">
      {[
        [48, 18],
        [82, 34],
        [126, 34],
      ].map(([top, h]) => (
        <i key={top} className="absolute -left-[3px] w-[3px] rounded-l-sm bg-[#2b2925]" style={{ top, height: h }} />
      ))}
      <i className="absolute -right-[3px] top-[96px] h-[56px] w-[3px] rounded-r-sm bg-[#2b2925]" />
      <div className={`relative size-full overflow-hidden rounded-[40px] border-[7px] border-[#1a1814] bg-white ${SHADOW_PHONE}`}>
        {children}
        <span className="absolute left-1/2 top-[7px] z-20 h-[19px] w-[68px] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

function Status({ light }: { light?: boolean }) {
  return (
    <div className={`absolute inset-x-0 top-[9px] z-10 flex items-center justify-between px-6 font-semibold ${U.xs} ${light ? "text-white" : "text-(--ink)"}`}>
      <span>19:12</span>
      <span className={`rounded-[4px] px-1 ${light ? "bg-white/30 text-white" : "bg-(--ink) text-white"}`}>94</span>
    </div>
  );
}

/* ================================================================== */
/* Screen: Overview                                                    */
/* ================================================================== */
function OverviewScreen({ m }: { m: Media }) {
  return (
    <div className="relative size-full bg-(--surface) px-3 pt-10">
      <Status />
      <div className={`flex items-center justify-between font-medium ${U.sm}`}>
        <span className="flex h-6 items-center gap-1.5 rounded-full bg-(--surface2) px-2.5">
          <Ic n="equal" className="size-3" /> Split
        </span>
        <span className="flex h-6 items-center gap-1.5 rounded-full bg-white pl-1 pr-2.5">
          <Photo src={m.b} size={18} className="rounded-full" />
          Aarav
        </span>
      </div>

      <p className={`mt-5 font-semibold ${U.lg}`}>
        Hello, Aarav.
        <span className="block font-medium text-(--mute)">What do you want to split today?</span>
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Stat label="Owed to you" amount="₹8,450.10" sub="3 people" />
        <Stat label="You owe" amount="₹0" sub="0 people" dim />
      </div>

      <p className={`mt-5 font-semibold ${U.md}`}>Groups</p>
      <div className={`mt-2 grid h-7 grid-cols-2 items-center rounded-full bg-(--surface2) p-0.5 font-medium ${U.sm}`}>
        <span className="flex h-full items-center justify-center gap-1.5 rounded-full bg-white">
          Open <i className={`grid size-4 place-items-center rounded-full bg-(--accent) not-italic text-white ${U.xs}`}>2</i>
        </span>
        <span className="flex items-center justify-center gap-1.5 text-(--sub)">Archived</span>
      </div>

      <GroupRow img={m.cover} title="Puri Beach Trip 2026" line="You owe" strong="₹3,140.40 to Priya Mohanty." m={m} />
      <GroupRow img={m.a} title="Flat 4B, Bhubaneswar" line="Rohan owes you" strong="₹1,250.00." m={m} />
    </div>
  );
}

function Stat({ label, amount, sub, dim }: { label: string; amount: string; sub: string; dim?: boolean }) {
  return (
    <div className={`rounded-xl bg-white p-2.5 ${SHADOW_SM}`}>
      <p className={`text-(--sub) ${U.xs}`}>{label}</p>
      <b className={`mt-1 block font-medium tabular-nums ${U.lg} ${dim ? "text-(--mute)" : ""}`}>{amount}</b>
      <small className={`text-(--mute) ${U.xs}`}>{sub}</small>
    </div>
  );
}

function GroupRow({ img, title, line, strong, m }: { img: string; title: string; line: string; strong: string; m: Media }) {
  return (
    <div className={`mt-2 rounded-xl bg-white p-2 ${SHADOW_SM}`}>
      <div className="flex items-center gap-2">
        <Photo src={img} size={34} className="rounded-md" />
        <div className="min-w-0 flex-1">
          <p className={`truncate font-medium ${U.sm}`}>{title}</p>
          <span className="mt-1 flex -space-x-1">
            <Photo src={m.a} size={12} className="rounded-full border border-white" />
            <Photo src={m.b} size={12} className="rounded-full border border-white" />
          </span>
        </div>
        <Ic n="right" className="size-3 text-(--mute)" />
      </div>
      <p className={`mt-2 text-(--sub) ${U.xs}`}>
        {line} <b className="font-medium text-(--ink)">{strong}</b>
      </p>
    </div>
  );
}

/* ================================================================== */
/* Screen: Groups                                                      */
/* ================================================================== */
function GroupsScreen({ m }: { m: Media }) {
  const rows = [
    { t: "Sea-view stay, Puri", s: "Priya paid ₹6,400", a: "₹1,067", st: "you owe", neg: true, icon: "bed" as const },
    { t: "Seafood dinner", s: "You paid ₹2,400", a: "₹400", st: "you lent", neg: false, icon: "fish" as const },
    { t: "Cab to Konark", s: "Rohan paid ₹1,800", a: "₹300", st: "you owe", neg: true, icon: "car" as const },
    { t: "Temple tickets", s: "You paid ₹600", a: "₹100", st: "you lent", neg: false, icon: "landmark" as const },
  ];
  return (
    <div className="relative size-full bg-white">
      <Status light />
      <div className="relative h-[150px]">
        <img src={m.cover} alt="" width={242} height={150} draggable={false} className="size-full object-cover" />
        <span className="absolute inset-x-0 top-0 h-16" style={{ background: scrim("to top", 0.4) }} />
        <span className="absolute inset-x-0 bottom-0 h-20" style={{ background: scrim("to bottom", 0.62) }} />
        <span className="absolute left-3 top-10 grid size-6 place-items-center rounded-full bg-black/35 text-white">
          <Ic n="back" className="size-3" />
        </span>
        <div className="absolute inset-x-3 bottom-4 text-white">
          <p className={`font-semibold ${U.lg}`}>Puri Beach Trip 2026</p>
          <p className={`mt-1 flex items-center gap-1.5 ${U.xs}`}>
            <span className="flex -space-x-1">
              <Photo src={m.a} size={14} className="rounded-full border border-white" />
              <Photo src={m.b} size={14} className="rounded-full border border-white" />
            </span>
            6 members · ₹18,420 total
          </p>
        </div>
      </div>

      <div className="relative -mt-3 rounded-t-[20px] bg-white px-3 pt-3">
        <p className={`font-semibold ${U.md}`}>Expenses</p>
        <ul className="mt-1 divide-y divide-(--line)">
          {rows.map((r, i) => (
            <motion.li
              key={r.t}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 + i * 0.07, duration: 0.3, ease: EASE_OUT }}
              className="flex items-center gap-2 py-2"
            >
              <span className="grid size-7 place-items-center rounded-full bg-(--surface2) text-(--sub)">
                <Ic n={r.icon} className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className={`truncate font-medium ${U.sm}`}>{r.t}</p>
                <p className={`text-(--mute) ${U.xs}`}>{r.s}</p>
              </div>
              <div className="text-right">
                <p className={`font-semibold tabular-nums ${U.sm}`}>{r.a}</p>
                <p className={`font-medium ${U.xs} ${r.neg ? "text-(--neg)" : "text-(--pos)"}`}>{r.st}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      <span className={`absolute bottom-4 left-1/2 flex h-8 -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-(--ink) px-4 font-semibold text-white shadow-[0_6px_14px_rgba(60,45,30,.25)] ${U.sm}`}>
        <Ic n="plus" className="size-3" /> Add expense
      </span>
    </div>
  );
}

/* ================================================================== */
/* Screen: Add expense                                                 */
/* ================================================================== */
function ExpenseScreen({ m }: { m: Media }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative size-full bg-white">
      <Status light />
      <div className="absolute inset-x-0 top-0 h-[72px] overflow-hidden">
        <img src={m.cover} alt="" width={242} height={72} draggable={false} className="size-full object-cover" />
        <span className="absolute inset-0" style={{ background: scrim("to top", 0.35) }} />
      </div>
      <span className="absolute left-3 top-9 grid size-6 place-items-center rounded-full bg-black/35 text-white">
        <Ic n="back" className="size-3" />
      </span>
      <span className="absolute right-3 top-9 grid size-6 place-items-center rounded-full bg-black/35 text-white">
        <Ic n="sliders" className="size-3" />
      </span>

      <div className="absolute inset-x-0 bottom-0 top-[63px] rounded-t-[20px] bg-white">
        <div className="relative h-[238px] rounded-t-[20px] bg-(--surface)">
          <span className="absolute left-3 top-3 grid size-6 place-items-center rounded-full bg-white text-(--ink)">
            <Ic n="close" className="size-3" />
          </span>
          <span className="absolute right-3 top-3 grid size-6 place-items-center rounded-full bg-(--ink) text-white">
            <Ic n="check" className="size-3" />
          </span>
          <div className={`absolute inset-x-0 top-[15px] flex justify-center gap-4 ${U.md}`}>
            <span className="relative font-medium">
              Expense
              <i className="absolute -bottom-1 left-1/2 h-[2px] w-3 -translate-x-1/2 rounded-full bg-(--accent-line)" />
            </span>
            <span className="text-(--sub)">Transfer</span>
          </div>

          <div className="absolute inset-x-3 top-14 flex items-center justify-between">
            <span className={`rounded-full bg-(--surface2) px-2.5 py-1 font-semibold ${U.xs}`}>INR</span>
            <span className={`flex items-center font-medium ${U.num}`}>
              ₹1,250.00
              <motion.i
                aria-hidden
                className="ml-0.5 inline-block h-[22px] w-[1.5px] bg-(--ink)"
                animate={reduce ? undefined : { opacity: [1, 1, 0, 0] }}
                transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
              />
            </span>
            <span className="grid size-6 place-items-center rounded-lg border border-dashed border-(--line) text-(--mute)">
              <Ic n="scan" className="size-3.5" />
            </span>
          </div>

          <div className={`absolute inset-x-3 top-24 flex h-8 items-center rounded-xl bg-white px-3 ${U.sm}`}>Dinner</div>

          <div className={`absolute inset-x-3 top-[132px] flex gap-1.5 overflow-hidden font-medium ${U.xs}`}>
            {[
              ["food", "Food"],
              ["calendar", "Today"],
              ["repeat", "Repeat"],
              ["note", "Note"],
            ].map(([ic, t]) => (
              <span key={t} className="flex h-6 shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white px-2.5">
                <Ic n={ic as keyof typeof PATHS} className="size-3" />
                {t}
              </span>
            ))}
          </div>

          <div className="absolute inset-x-3 top-[168px] flex h-[38px] items-center gap-2 rounded-xl bg-(--surface2) px-2">
            <span className="relative grid size-6 place-items-center rounded-lg bg-white">
              <span className="flex h-3 items-center gap-[1.5px]">
                {[0.5, 1, 0.7, 0.9].map((h, i) => (
                  <motion.i
                    key={i}
                    aria-hidden
                    className="h-3 w-[1.5px] origin-center rounded-full bg-(--ink)"
                    style={{ scaleY: h }}
                    animate={reduce ? undefined : { scaleY: [h, 1, h * 0.5, h] }}
                    transition={{ duration: 1.2, delay: i * 0.12, repeat: Infinity, ease: "easeInOut" }}
                  />
                ))}
              </span>
              <i className="absolute -right-1 -top-1 grid size-3 place-items-center rounded-full bg-(--accent) text-white">
                <Ic n="plus" className="size-2" />
              </i>
            </span>
            <span className="min-w-0">
              <b className={`block font-semibold ${U.sm}`}>Voice entry</b>
              <small className={`block -indent-[.4em] text-(--sub) ${U.xs}`}>“Dinner, twelve fifty, split with Priya”</small>
            </span>
          </div>

          <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1" aria-hidden>
            <i className="size-1 rounded-full bg-(--ink)" />
            <i className="size-1 rounded-full bg-(--line)" />
          </span>
        </div>

        <div className="px-3 pt-3">
          <p className={`text-(--mute) ${U.xs}`}>Who paid and how to split</p>
          <div className={`mt-2 flex h-8 items-center justify-between rounded-xl bg-(--surface) pl-3 pr-1 ${U.sm}`}>
            Paid by
            <span className={`flex h-6 items-center gap-1 whitespace-nowrap rounded-full bg-white pl-1 pr-2 font-medium ${U.xs}`}>
              <Photo src={m.b} size={16} className="rounded-full" />
              Aarav <span className="font-normal text-(--mute)">(you)</span>
              <Ic n="right" className="size-2.5 text-(--mute)" />
            </span>
          </div>

          <div className="mt-2 rounded-xl bg-(--surface) p-2">
            <p className={`flex items-center justify-between px-1 ${U.sm}`}>
              And split <Ic n="up" className="size-3 text-(--mute)" />
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              <span className={`flex h-6 items-center gap-1 whitespace-nowrap rounded-full bg-(--ink) px-2.5 font-medium text-white ${U.xs}`}>
                <Ic n="equal" className="size-3" /> Equally
              </span>
              <span className="grid size-6 place-items-center rounded-full bg-(--surface2) text-(--sub)">
                <Ic n="percent" className="size-3" />
              </span>
              <span className={`grid size-6 place-items-center rounded-full bg-(--surface2) font-semibold text-(--sub) ${U.xs}`}>0.1</span>
            </div>
            <div className="mt-1 divide-y divide-(--line)">
              {[
                ["Aarav", "(you)", "₹625"],
                ["Priya Mohanty", "", "₹625"],
              ].map(([n, y, a]) => (
                <div key={n} className={`flex h-7 items-center gap-2 px-1 ${U.sm}`}>
                  <i className="grid size-3.5 place-items-center rounded-full bg-(--ink) text-white">
                    <Ic n="check" className="size-2" />
                  </i>
                  <span className="flex-1">
                    {n} {y && <span className="text-(--mute)">{y}</span>}
                  </span>
                  <b className="font-medium tabular-nums">{a}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* Screen: Balances                                                    */
/* ================================================================== */
function BalancesScreen({ m }: { m: Media }) {
  const people = [
    { img: m.a, n: "Priya Mohanty", t: "You owe", a: "₹3,140.40", btn: "Settle up", primary: true },
    { img: m.b, n: "Rohan Das", t: "Owes you", a: "₹1,250.00", btn: "Remind", primary: false },
    { img: m.c, n: "Meera Sahu", t: "Owes you", a: "₹820.00", btn: "Remind", primary: false },
  ];
  return (
    <div className="relative size-full bg-(--surface) px-3 pt-10">
      <Status />
      <p className={`font-semibold ${U.lg}`}>Balances</p>

      <div className={`mt-3 rounded-xl bg-white p-3 ${SHADOW_SM}`}>
        <p className={`text-(--sub) ${U.xs}`}>Overall you are owed</p>
        <p className={`mt-1 font-medium text-(--pos) ${U.num}`}>₹5,309.60</p>
        <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-(--surface2)">
          <motion.i className="absolute inset-y-0 left-0 w-[63%] origin-left bg-(--pos)" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT }} />
          <motion.i className="absolute inset-y-0 left-[63%] w-[22%] origin-left bg-(--neg)" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT }} />
        </div>
        <div className={`mt-2 flex justify-between text-(--sub) ${U.xs}`}>
          <span>Owed ₹8,450.10</span>
          <span>You owe ₹3,140.40</span>
        </div>
      </div>

      <p className={`mt-4 font-semibold ${U.md}`}>People</p>
      <ul className="mt-2 space-y-2">
        {people.map((p, i) => (
          <motion.li
            key={p.n}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.08, duration: 0.3, ease: EASE_OUT }}
            className={`flex items-center gap-2 rounded-xl bg-white p-2 ${SHADOW_SM}`}
          >
            <Photo src={p.img} size={28} className="rounded-full" />
            <div className="min-w-0 flex-1">
              <p className={`truncate font-medium ${U.sm}`}>{p.n}</p>
              <p className={`text-(--sub) ${U.xs}`}>
                {p.t} <b className={`font-semibold tabular-nums ${p.primary ? "text-(--neg)" : "text-(--pos)"}`}>{p.a}</b>
              </p>
            </div>
            <span className={`whitespace-nowrap rounded-full px-2.5 py-1 font-semibold ${U.xs} ${p.primary ? "bg-(--accent) text-white" : "bg-(--surface2) text-(--ink)"}`}>
              {p.btn}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
