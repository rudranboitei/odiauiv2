"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { FaAndroid, FaApple } from "react-icons/fa";

export type SplitlyFeaturesProps = {
  brand?: string;
  /** Demo photo for the widget mock-up, swap for your own PNG */
  coverImage?: string;
  className?: string;
};

export type FeaturesProps = SplitlyFeaturesProps;

/* ------------------------------------------------------------------ */
/* Tokens (same warm neutral set as the other sections)                 */
/* ------------------------------------------------------------------ */
const TOKENS =
  "[--ink:#121211] [--sub:#5f5f5c] [--mute:#6f6f6b] [--surface:#f6f5f2] [--surface2:#ebeae6] [--line:rgba(60,45,30,.1)] [--accent:#c9441d] [--accent-line:#ef6a45]";

const T = {
  h2: "text-[clamp(1.75rem,1.2rem+1.9vw,2.25rem)] font-normal leading-[1.1] tracking-[-.03em] text-balance text-(--ink)",
  lead: "text-[1.0625rem] font-normal leading-[1.45] text-(--sub) text-pretty",
  h3: "text-base font-medium leading-[1.3] text-(--ink)",
  body: "text-base font-normal leading-[1.55] text-(--sub) text-pretty",
  small: "text-sm font-normal leading-[1.5] text-(--sub) text-pretty",
  micro: "text-[11px] leading-none",
} as const;

/* App mock-up scale (separate from the page scale) */
const U = {
  xs: "text-[9px] leading-[1.3]",
  sm: "text-[10.5px] leading-[1.3]",
  lg: "text-[15px] leading-[1.25] tracking-[-.01em]",
} as const;

const EASE_OUT = [0.2, 0.7, 0.2, 1] as const;

/* ------------------------------------------------------------------ */
/* Icons: one set, one stroke width                                     */
/* ------------------------------------------------------------------ */
const PATHS = {
  upload: "M12 15V4M7.5 8.5L12 4l4.5 4.5M5 15v4h14v-4",
  divide: "M5 12h14M12 6.5h.01M12 17.5h.01",
  swap: "M4 9h13l-3-3M20 15H7l3 3",
  shield: "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4",
  face: "M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 10v1M15 10v1M9 15c1 1 5 1 6 0",
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0",
  note: "M5 5h14v10l-4 4H5zM15 19v-4h4",
  route: "M6 6a2 2 0 1 0 .01 0M18 18a2 2 0 1 0 .01 0M8 6h6a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h6",
  tag: "M3 12V4h8l10 10-8 8zM7.5 8h.01",
  calculator: "M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01",
  download: "M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19h14",
  sparkle: "M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  mic: "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4",
  scan: "M4 9V7a3 3 0 0 1 3-3h2M15 4h2a3 3 0 0 1 3 3v2M20 15v2a3 3 0 0 1-3 3h-2M9 20H7a3 3 0 0 1-3-3v-2M8 12h8",
  plus: "M12 5v14M5 12h14",
  right: "M9 6l6 6-6 6",
  clock: "M12 3a9 9 0 1 0 .01 0M12 7v5l3 2",
} as const;

type IconName = keyof typeof PATHS;

function Ic({ n, className = "size-5" }: { n: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={PATHS[n]} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Content (placeholder copy, edit to match the real product)           */
/* ------------------------------------------------------------------ */
type Feature = { icon: IconName; title: string; text: string; pro?: boolean };

export const FEATURES: Feature[] = [
  { icon: "upload", title: "Import your history", text: "Bring over groups and past expenses from a spreadsheet or another split app, and carry on from where you stopped." },
  { icon: "divide", title: "Split your way", text: "Equally, by percentage, by shares or by exact amounts. Pick what is fair and let the app do the arithmetic." },
  { icon: "swap", title: "Convert currencies", text: "Log a trip in the money you actually spent, and keep every balance in the currency your group prefers.", pro: true },
  { icon: "shield", title: "Encrypted data", text: "Your groups and amounts are encrypted and only visible to the people in them." },
  { icon: "face", title: "Biometric lock", text: "Open the app with Face ID or a fingerprint, a useful extra when you share a phone." },
  { icon: "bell", title: "Friendly reminders", text: "Nudge someone about a pending balance from the app, without an awkward message in the group chat." },
  { icon: "note", title: "Group notes", text: "Write down who agreed to what next to the expense, so nothing gets lost in chat history." },
  { icon: "route", title: "Simpler settlements", text: "Fewer payments at the end of a trip or month. The app finds the shortest way to square everyone up." },
  { icon: "tag", title: "Automatic categories", text: "Groceries, rent, cabs and dinners are sorted for you the moment you save an expense." },
  { icon: "calculator", title: "Built-in calculator", text: "Add up a bill or divide a tip without leaving the screen where you are logging the expense." },
  { icon: "download", title: "Export to CSV", text: "Download the full history whenever you want, in a file that opens in any spreadsheet." },
  { icon: "sparkle", title: "Insights", text: "See totals, trends and who spends where, for the whole group or one person." },
];

/* ------------------------------------------------------------------ */
export function SplitlyFeatures({
  brand = "Splitly",
  coverImage = "https://picsum.photos/seed/splitly-puri/160/160",
  className = "",
}: SplitlyFeaturesProps) {
  return (
    <MotionConfig reducedMotion="user">
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&display=swap" />
      <section
        id="features"
        aria-labelledby="features-title"
        className={`w-full bg-white px-3 py-16 font-['Figtree',system-ui,sans-serif] text-(--ink) antialiased selection:bg-(--accent-line)/25 selection:text-(--ink) md:px-6 md:py-[104px] ${TOKENS} ${className}`}
      >
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="mx-auto max-w-[520px] px-3 text-center"
        >
          <h2 id="features-title" className={T.h2}>
            Features that simplify every expense.
          </h2>
          <p className={`mt-3 ${T.lead}`}>Get more control over household, travel and group expenses with {brand}.</p>
        </motion.div>

        {/* card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT }}
          className="mx-auto mt-12 w-full max-w-[804px] rounded-[28px] bg-white p-1 shadow-[0_0_0_1px_rgba(60,45,30,.05),0_10px_32px_rgba(60,45,30,.06)]"
        >
          <ul className="grid gap-[3px] overflow-hidden rounded-3xl sm:grid-cols-2 md:grid-cols-3">
            {FEATURES.map((f, i) => (
              <motion.li
                key={f.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06, ease: EASE_OUT }}
                className="flex min-h-[176px] flex-col justify-between gap-6 bg-(--surface) p-5"
              >
                <Ic n={f.icon} className="size-5 text-(--ink)" />
                <div>
                  <h3 className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${T.h3}`}>
                    {f.title}
                    {f.pro && (
                      <span className={`rounded px-1.5 py-1 font-semibold uppercase tracking-[.06em] text-white bg-(--accent) ${T.micro}`}>
                        Pro
                      </span>
                    )}
                  </h3>
                  <p className={`mt-2 ${T.small}`}>{f.text}</p>
                </div>
              </motion.li>
            ))}

            {/* widgets */}
            <motion.li
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="grid items-center gap-6 overflow-hidden bg-(--surface) pt-8 sm:col-span-2 md:col-span-3 md:grid-cols-2 md:gap-0 md:pt-0"
            >
              <WidgetArt cover={coverImage} />
              <div className="px-5 pb-10 md:px-0 md:py-10 md:pr-10">
                <p className="flex items-center gap-2.5 text-base font-medium">
                  <span className="grid size-8 place-items-center rounded-lg bg-(--accent) text-white">
                    <Ic n="grid" className="size-[18px]" />
                  </span>
                  Widgets
                </p>
                <h3 className={`mt-4 ${T.h2}`}>Full control right on your home screen.</h3>
                <p className={`mt-3 ${T.body}`}>
                  Track group balances, recent expenses and budgets straight from your home screen.
                </p>
              </div>
            </motion.li>
          </ul>

          <p className={`flex items-center justify-center gap-2.5 py-4 ${T.small}`}>
            <span className="flex items-center gap-2 rounded-full bg-(--surface) px-2.5 py-1.5 text-(--ink)" aria-hidden>
              <FaApple className="size-3.5" />
              <FaAndroid className="size-3.5" />
            </span>
            Available for iOS and Android
          </p>
        </motion.div>
      </section>
    </MotionConfig>
  );
}

export { SplitlyFeatures as Features };
export default SplitlyFeatures;

/* ------------------------------------------------------------------ */
/* Widgets mock-up                                                      */
/* ------------------------------------------------------------------ */
function WidgetArt({ cover }: { cover: string }) {
  return (
    <div className="relative mx-auto h-[270px] w-[260px] md:ml-[12%] md:mr-0 md:mt-8 md:h-[300px]" aria-hidden>
      {/* phone top */}
      <div className="absolute left-[41px] top-[20px] h-[240px] w-[178px] overflow-hidden rounded-t-[30px] border-[5px] border-b-0 border-[#1a1814] bg-(--surface) [mask-image:linear-gradient(#000_55%,transparent)]">
        <span className={`absolute left-[18px] top-[10px] font-semibold ${U.xs}`}>19:12</span>
        <span className="absolute left-1/2 top-[6px] h-[14px] w-[50px] -translate-x-1/2 rounded-full bg-black" />
        <span className={`absolute right-[14px] top-[9px] rounded-[3px] bg-(--ink) px-1 font-semibold text-white ${U.xs}`}>94</span>
      </div>

      {/* main widget */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-0 top-[68px] w-[260px] rounded-[20px] bg-white p-2.5 shadow-[0_1px_2px_rgba(60,45,30,.06),0_12px_28px_rgba(60,45,30,.1)]"
      >
        <div className="flex items-center gap-2">
          <img src={cover} alt="" width={30} height={30} draggable={false} className="size-[30px] shrink-0 rounded-lg object-cover outline-1 -outline-offset-1 outline-black/10" />
          <div className="min-w-0 flex-1">
            <p className={`text-(--mute) ${U.xs}`}>Group</p>
            <p className={`truncate font-medium ${U.lg}`}>Puri Beach Trip</p>
          </div>
          <span className="grid size-6 place-items-center rounded-full bg-(--surface2) text-(--ink)"><Ic n="mic" className="size-3" /></span>
          <span className="grid size-6 place-items-center rounded-full bg-(--surface2) text-(--ink)"><Ic n="scan" className="size-3" /></span>
          <span className="grid size-[26px] place-items-center rounded-full bg-(--ink) text-white"><Ic n="plus" className="size-3.5" /></span>
        </div>

        <div className={`mt-2.5 flex items-center justify-between px-1 text-(--sub) ${U.xs}`}>
          <span className="flex items-center gap-1">
            <Ic n="clock" className="size-2.5" /> Budget · <b className="font-medium text-(--ink)">Monthly</b>
          </span>
          <span className="flex items-center gap-0.5">Dec 1–31 <Ic n="right" className="size-2.5" /></span>
        </div>

        <div className="mt-1.5 rounded-xl bg-(--surface) p-2.5">
          <p className={`font-medium tabular-nums ${U.lg}`}>
            ₹18,420 <span className="font-normal text-(--mute)">/ ₹30,000</span>
          </p>
          <div className="relative mt-2 h-1 overflow-hidden rounded-full bg-(--surface2)">
            <motion.i
              className="absolute inset-y-0 left-0 w-[61%] origin-left rounded-full bg-(--accent-line)"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE_OUT }}
            />
          </div>
          <p className={`mt-2 text-(--sub) ${U.xs}`}>
            Used <b className="font-semibold text-(--ink)">61%</b>, average of ₹2,340 per day.
          </p>
        </div>
      </motion.div>

      {/* second widget, half hidden */}
      <div className="absolute left-[22px] top-[212px] w-[216px] rounded-2xl bg-white/70 p-2.5 [mask-image:linear-gradient(#000_30%,transparent)]">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="size-6 -rotate-90" fill="none" strokeWidth="3">
            <circle cx="12" cy="12" r="9" stroke="#ebeae6" />
            <circle cx="12" cy="12" r="9" stroke="#ef6a45" strokeLinecap="round" strokeDasharray="56.5" strokeDashoffset="25" />
          </svg>
          <div>
            <p className={`font-medium ${U.xs}`}>Goa Weekend</p>
            <p className={`tabular-nums ${U.sm}`}>₹8,200 <span className="text-(--mute)">/ ₹15,000</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
