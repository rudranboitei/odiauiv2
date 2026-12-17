"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { FaAndroid, FaApple } from "react-icons/fa";

export type SplitlyHeroProps = {
  brand?: string;
  iosHref?: string;
  androidHref?: string;
  iosIcon?: ReactNode;
  androidIcon?: ReactNode;
  className?: string;
};

const TONES = {
  orange: "bg-linear-135 from-[#eeae8d] to-[#d97757]",
  green: "bg-linear-135 from-[#9bd3b0] to-[#4aa57a]",
  grey: "bg-linear-135 from-[#d8d6d1] to-[#8f8c85]",
  gold: "bg-linear-135 from-[#f3d08a] to-[#d6a032]",
};

const FACE = "bg-[radial-gradient(circle_at_35%_40%,#e7bc96_0_16%,transparent_18%),radial-gradient(circle_at_68%_45%,#d9a47a_0_16%,transparent_18%),linear-gradient(135deg,#8a6a52,#3b2b22)]";

const WIDGET = "absolute size-39 rounded-[26px] border border-black/5 bg-white p-4 text-left shadow-[0_1px_2px_rgba(0,0,0,.04),0_14px_34px_rgba(0,0,0,.09)] font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Text',system-ui,sans-serif]";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] as const },
});

export default function SplitlyHero({
  brand = "Splitly",
  iosHref = "#",
  androidHref = "#",
  iosIcon = <FaApple className="size-4" />,
  androidIcon = <FaAndroid className="size-4" />,
  className = "",
}: SplitlyHeroProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Scale the 736px stage to fit whatever container the component sits in
  useEffect(() => {
    if (!wrap.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setScale(Math.min(1, entry.contentRect.width / 736)),
    );
    observer.observe(wrap.current);
    return () => observer.disconnect();
  }, []);

  const stores = [
    { label: "iOS", href: iosHref, icon: iosIcon },
    { label: "Android", href: androidHref, icon: androidIcon },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap" />
      <section
        className={`relative isolate w-full overflow-hidden bg-white font-['Figtree',system-ui,sans-serif] text-(--ink) antialiased [--card:#fff] [--ink:#151515] [--mute:#8b8b89] [--screen:#f4f3f1] [--soft:#e8e7e4] ${className}`}
      >
        <nav className="absolute left-1/2 top-4 z-20 flex h-14 w-[min(560px,calc(100%-24px))] -translate-x-1/2 items-center justify-between rounded-full border border-black/5 bg-white pl-4 pr-2 shadow-[0_1px_10px_rgba(0,0,0,.05)]">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <svg width="30" height="30" viewBox="0 0 22 22">
              <defs><linearGradient id="splitly-lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eeae8d" /><stop offset="1" stopColor="#c4623f" /></linearGradient></defs>
              <rect width="22" height="22" rx="6" fill="url(#splitly-lg)" />
              <path d="M11 4.5a6.5 6.5 0 1 0 0 13z" fill="#fff" />
              <path d="M11 4.5a6.5 6.5 0 0 1 0 13z" fill="#fff" opacity=".45" />
            </svg>
            {brand}
            <sup className="-ml-1.5 text-[8px]">®</sup>
          </div>
          <div className="flex items-center gap-2 text-[13px] font-semibold">
            <span className="flex items-center h-10 gap-1.5 rounded-full border border-[#e4e4e2] px-3">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 7 8M12 5c-.5 4-3 7-8 9M14 20l4-9 4 9M15.5 17h5" /></svg>
              EN
            </span>
            <a href="#download" className="flex h-10 items-center rounded-full bg-[#111] px-4 text-white transition hover:bg-black/80">
              <span className="max-[380px]:hidden">Download free</span>
              <span className="hidden max-[380px]:inline">Get app</span>
            </a>
          </div>
        </nav>

        <div className="px-5 pt-32 text-center">
          <motion.div {...rise(0)} className="mb-7 flex items-center justify-center gap-1">
            <Laurel />
            <p className="text-[5.5px] leading-snug text-(--mute)">
              BEST APP
              <b className="block text-[7px] font-medium text-(--ink)">Split expenses</b>· 2026 ·
            </p>
            <Laurel flip />
          </motion.div>
          <motion.h1 {...rise(0.08)} className="text-[40px] font-normal leading-[1.07] tracking-[-.03em]">
            {brand}: settle up
            <br />
            with friends, trips
            <br />
            and roommates.
          </motion.h1>
          <motion.p {...rise(0.16)} className="mx-auto mt-5 max-w-90 text-[11px] leading-normal text-(--mute)">
            Log who paid, see who owes and settle up in a tap. Made for flatmates, weekend trips,
            couples and every group in between.
          </motion.p>
          <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap justify-center gap-2.5">
            {stores.map((s) => (
              <motion.a key={s.label} href={s.href} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} className="flex h-9 items-center justify-center gap-2 rounded-full bg-[#111] px-4 text-[12.5px] font-semibold text-white shadow-[0_6px_16px_rgba(0,0,0,.14)]">
                {s.icon}
                <span>Download for {s.label}</span>
              </motion.a>
            ))}
          </motion.div>
          <motion.div {...rise(0.32)} className="mt-5 flex items-center justify-center gap-2 text-[10.5px] text-(--mute)">
            <span className="flex -space-x-1.5">
              {Object.values(TONES).map((tone) => (
                <i key={tone} className={`size-4.5 rounded-full border-2 border-white ${tone}`} />
              ))}
            </span>
            6 friends, 14 bills, 0 awkward moments in Puri.
          </motion.div>
        </div>

        <div ref={wrap} aria-hidden className="relative mt-8 w-full overflow-hidden" style={{ height: 620 * scale }}>
          <div className="absolute left-1/2 top-0 -ml-92 h-155 w-184 origin-top" style={{ transform: `scale(${scale})` }}>
            <motion.div {...rise(0.6)} className={`${WIDGET} left-7 top-16`}>
              <p className="text-[12px] font-semibold text-[#d97757]">Puri Trip</p>
              <p className="mt-6 text-[11px] text-[#8e8e93]">You owe</p>
              <p className="text-[26px] font-semibold leading-tight tracking-tight">₹3,140</p>
              <p className="mt-1 text-[11px] text-[#8e8e93]">to Priya Mohanty</p>
            </motion.div>
            <motion.div {...rise(0.8)} className={`${WIDGET} left-139 top-44`}>
              <p className="text-[12px] font-semibold text-[#34a853]">Settled up</p>
              <span className={`mt-3 block size-10 rounded-full ${FACE}`} />
              <p className="mt-3 text-[13px] font-semibold">Rohan paid ₹1,250</p>
              <p className="text-[11px] text-[#8e8e93]">Just now</p>
            </motion.div>

            {/* Phone, top half */}
            <div className="absolute left-52 top-0 h-73 w-80 overflow-hidden rounded-t-[46px] border-9 border-b-0 border-[#101010] bg-(--screen)">
              <span className="absolute left-1/2 top-2 h-6 w-21 -translate-x-1/2 rounded-full bg-black" />
              <span className="absolute left-6 top-5 text-xs font-semibold">19:12</span>
              <span className="absolute right-4 top-5 flex items-center gap-1.5">
                <svg width="16" height="10" viewBox="0 0 16 10" fill="#111"><path d="M0 6h2.5v4H0zM4 4h2.5v6H4zM8 2h2.5v8H8zM12 0h2.5v10H12z" /></svg>
                <svg width="13" height="10" viewBox="0 0 13 10" fill="none" stroke="#111" strokeWidth="1.8" strokeLinecap="round"><path d="M1 3.5a8 8 0 0 1 11 0M3 6a5 5 0 0 1 7 0" /><circle cx="6.5" cy="8.3" r=".6" fill="#111" /></svg>
                <span className="rounded-[5px] bg-[#1a1a1a] px-1.5 text-[8px] font-bold text-white">94</span>
              </span>
              <div className="absolute inset-x-3 top-12 flex justify-between text-[11.5px] font-medium">
                <span className="flex h-6.5 items-center gap-1.5 rounded-full bg-white px-2.5">
                  <svg width="13" height="13" viewBox="0 0 14 14"><circle cx="7" cy="7" r="6" fill="#d9d8d5" /><path d="M7 1a6 6 0 0 1 0 12z" fill="#222" transform="rotate(135 7 7)" /></svg>
                  Split
                  <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="#222" strokeWidth="1.5" strokeLinecap="round"><path d="M2 3.5l3 3 3-3" /></svg>
                </span>
                <span className="flex gap-2">
                  <span className="grid size-6.5 place-items-center rounded-full bg-white">
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="#222" strokeWidth="1.2"><path d="M1 5s2.2-4 6-4 6 4 6 4-2.2 4-6 4-6-4-6-4z" /><circle cx="7" cy="5" r="1.8" /></svg>
                  </span>
                  <span className="flex h-6.5 items-center gap-1.5 rounded-full bg-white pl-3 pr-2.5">
                    <i className="size-5.5 rounded-full bg-[radial-gradient(circle_at_50%_38%,#e0b08a_0_28%,transparent_30%),linear-gradient(135deg,#6b4a38,#2b1d16)]" />
                    Aarav
                  </span>
                </span>
              </div>
              <div className="absolute left-5 top-24 text-[17px] font-semibold leading-5.5">
                Hello, Aarav.
                <span className="block font-medium text-(--mute)/70">What do you want to split today?</span>
              </div>
              <div className="absolute inset-x-3.5 top-38 grid grid-cols-2 gap-2">
                <Balance label="Owed to you" amount="₹ 8,450.10" people="3 people" />
                <Balance label="You owe" amount="₹ 0" people="0 people" muted />
              </div>
            </div>

            {/* Groups sheet fading out */}
            <div className="absolute left-55.5 top-72 h-82 w-73.5 border-x-4 border-[#151515] bg-(--screen) px-4 pt-3 [mask-image:linear-gradient(#000_52%,transparent_96%)]">
              <div className="text-[10.5px] font-semibold">Groups</div>
              <div className="mt-2 grid grid-cols-2 rounded-full bg-(--soft) p-0.5 text-center text-[10px] font-medium leading-6 text-(--mute)">
                <span className="rounded-full bg-white text-(--ink)">Open <Count className={TONES.orange}>2</Count></span>
                <span>Archived <Count className="bg-[#d3d2cf]">1</Count></span>
              </div>
              <div className="mt-4 rounded-xl bg-white p-2.5">
                <div className="flex gap-2">
                  <i className={`size-10.5 rounded-[11px] border-2 border-white ring-1 ring-[#e2e1de] ${FACE}`} />
                  <span className="flex-1 pt-1 text-[12.5px] font-medium">Puri Beach Trip 2026</span>
                  <span className="text-[11px] text-(--mute)">›</span>
                </div>
                <div className="-mt-4 ml-12.5 flex -space-x-0.5">
                  <i className="size-3 rounded-full border border-white bg-[#b98b6a]" />
                  <i className="size-3 rounded-full border border-white bg-[#7a5a48]" />
                </div>
                <p className="mt-3 text-[9.5px] text-(--mute)">
                  You owe <b className="text-(--ink)">₹ 3,140.40</b> to Priya Mohanty.
                </p>
                <div className="mt-2 flex gap-1.5 text-[8.5px] text-(--mute)">
                  <span className="rounded-full border border-(--soft) px-2 py-0.5">◷ Last updated · Today</span>
                  <span className="rounded-full border border-(--soft) px-2 py-0.5">◔ 20.8%</span>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 1.3 }}
              className="absolute left-81.5 top-122 z-10 flex h-7 w-22.5 items-center justify-center gap-1.5 rounded-full bg-linear-135 from-[#eeae8d] via-[#d97757] to-[#c4623f] text-[12.5px] font-semibold text-white shadow-[0_8px_20px_rgba(217,119,87,.42)]"
            >
              ♥ Couple
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export { SplitlyHero };

function Balance({ label, amount, people, muted }: { label: string; amount: string; people: string; muted?: boolean }) {
  return (
    <div className="rounded-xl bg-(--soft) p-1 pt-2 text-[9.5px] font-medium">
      <div className="flex justify-between px-1 pb-2">
        {label}
        <span className="text-(--mute)">›</span>
      </div>
      <div className="rounded-lg bg-(--card) p-2.5">
        <b className={`block text-[16.5px] font-medium ${muted ? "text-(--mute)/50" : ""}`}>{amount}</b>
        <small className="text-[9px] text-(--mute)">{people}</small>
      </div>
    </div>
  );
}

function Laurel({ flip }: { flip?: boolean }) {
  return (
    <svg width="14" height="28" viewBox="0 0 16 30" fill="none" stroke="#999" strokeWidth="1.2" className={flip ? "-scale-x-100" : ""}>
      <path d="M12 28C4 24 2 14 6 3" />
      <ellipse cx="4.5" cy="9" rx="2" ry="3.4" transform="rotate(-20 4.5 9)" />
      <ellipse cx="4.5" cy="16" rx="2" ry="3.4" transform="rotate(-8 4.5 16)" />
      <ellipse cx="7" cy="22.5" rx="2" ry="3.4" transform="rotate(10 7 22.5)" />
    </svg>
  );
}

function Count({ className, children }: { className: string; children: ReactNode }) {
  return <i className={`ml-1 inline-grid size-3.5 place-items-center rounded-full text-[8px] not-italic leading-none text-white ${className}`}>{children}</i>;
}
