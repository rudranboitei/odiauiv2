"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  MotionConfig,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import { FaApple, FaGooglePlay, FaSuitcase } from "react-icons/fa";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export type SplitlyHeroProps = {
  brand?: string;
  links?: string[];
  iosHref?: string;
  androidHref?: string;
  iosIcon?: ReactNode;
  androidIcon?: ReactNode;
  className?: string;
};

/* -------------------------------------------------------------------------- */
/* Design constants                                                           */
/* -------------------------------------------------------------------------- */

const STAGE_W = 1032;
const STAGE_H = 1070;

const CARD_W = 548;
const CARD_H = 247;
const CARD_CY = 798;

const N_CARDS = 6;
const SPACING = 360 / N_CARDS;
const GAP_DEG = 9;
const CARD_DEG = SPACING - GAP_DEG;

const RADIUS = Math.round(
  CARD_W / ((CARD_DEG * Math.PI) / 180),
);

const SLICES = 12;
const SLICE_W = CARD_W / SLICES;
const PERSPECTIVE = 2500;

const face = (from: string, to: string) =>
  `radial-gradient(circle at 35% 40%, #e7bc96 0 16%, transparent 18%), radial-gradient(circle at 68% 45%, #d9a47a 0 16%, transparent 18%), linear-gradient(135deg, ${from}, ${to})`;

type GroupCard = {
  title: string;
  pre: string;
  strong: string;
  when: string;
  pct: string;
  photo: string;
  avatars: [string, string];
};

/* -------------------------------------------------------------------------- */
/* Demo data                                                                  */
/* -------------------------------------------------------------------------- */

const CARDS: GroupCard[] = [
  {
    title: "Puri Beach Trip 2026",
    pre: "You owe",
    strong: "₹3,140.40 to Priya Mohanty.",
    when: "Today",
    pct: "20.8%",
    photo: face("#8a6a52", "#3b2b22"),
    avatars: [
      face("#6b4a38", "#2b1d16"),
      face("#c58f6b", "#6a4330"),
    ],
  },
  {
    title: "Flat 4B, Bhubaneswar",
    pre: "Rohan owes you",
    strong: "₹1,250.00.",
    when: "Friday",
    pct: "84%",
    photo: face("#6d8ba0", "#2c3f4d"),
    avatars: [
      face("#7a5a48", "#2b1d16"),
      face("#b98b6a", "#5a3a2a"),
    ],
  },
  {
    title: "Goa Weekend",
    pre: "You owe",
    strong: "₹820.00 to Meera Das.",
    when: "Today",
    pct: "42%",
    photo: face("#c98a6b", "#5a2f22"),
    avatars: [
      face("#6b4a38", "#2b1d16"),
      face("#d3a07c", "#6a4330"),
    ],
  },
  {
    title: "Aanya's expenses",
    pre: "Meera owes you",
    strong: "₹3,200.00.",
    when: "Friday",
    pct: "61%",
    photo: face("#9bb08a", "#3d5233"),
    avatars: [
      face("#b98b6a", "#5a3a2a"),
      face("#6b4a38", "#2b1d16"),
    ],
  },
  {
    title: "Konark Day Trip",
    pre: "You are",
    strong: "all settled up.",
    when: "Monday",
    pct: "100%",
    photo: face("#b7a0c9", "#4a3a5c"),
    avatars: [
      face("#c58f6b", "#6a4330"),
      face("#7a5a48", "#2b1d16"),
    ],
  },
  {
    title: "Diwali Dinner",
    pre: "Rohan owes you",
    strong: "₹640.00.",
    when: "Sunday",
    pct: "9%",
    photo: face("#d6b36a", "#6b4a1a"),
    avatars: [
      face("#6b4a38", "#2b1d16"),
      face("#d3a07c", "#6a4330"),
    ],
  },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.8,
    delay,
    ease: [0.2, 0.7, 0.2, 1] as const,
  },
});

/* -------------------------------------------------------------------------- */
/* Main component                                                             */
/* -------------------------------------------------------------------------- */

export function SplitlyHero({
  brand = "Splitly",
  links = ["About", "PRO", "Tools", "Blog", "FAQs"],
  iosHref = "#",
  androidHref = "#",
  iosIcon = <FaApple />,
  androidIcon = <FaGooglePlay />,
  className = "",
}: SplitlyHeroProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(1);
  const [measured, setMeasured] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const uid = useId().replace(/:/g, "");
  const logoGradientId = `${uid}-logo-gradient`;

  /* ---------------------------------------------------------------------- */
  /* Parent-based responsive scaling                                       */
  /* ---------------------------------------------------------------------- */

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;

    const update = (width: number) => {
      if (!width) return;

      // Scale against the actual design width, not an arbitrary breakpoint.
      const nextScale = Math.min(1, width / STAGE_W);

      setScale(nextScale);
      setMeasured(true);
    };

    const observer = new ResizeObserver(([entry]) => {
      update(entry.contentRect.width);
    });

    observer.observe(element);

    update(element.getBoundingClientRect().width);

    return () => observer.disconnect();
  }, []);

  const stageHeight = STAGE_H * scale;

  const stores = [
    {
      small: "Download on the",
      label: "App Store",
      href: iosHref,
      icon: iosIcon,
    },
    {
      small: "Get it on",
      label: "Google Play",
      href: androidHref,
      icon: androidIcon,
    },
  ];

  /* ---------------------------------------------------------------------- */
  /* Render                                                                 */
  /* ---------------------------------------------------------------------- */

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={[
          "relative isolate flex w-full min-w-0 flex-col items-center",
          "overflow-x-clip bg-[#ebebe6] text-[#121211]",
          "font-sans antialiased",
          className,
        ].join(" ")}
      >
        {/* NAVIGATION */}

        <nav className="sticky top-3 z-40 mx-auto mt-3 flex h-12 w-[calc(100%-24px)] max-w-[920px] items-center justify-between rounded-full bg-white pl-5 pr-3 shadow-[0_2px_14px_rgba(0,0,0,0.06)] sm:h-[52px] sm:pl-6 sm:pr-4 md:top-5 md:mt-5 md:h-[60px] md:pl-7 md:pr-2.5">
          {/* BRAND */}

          <a
            href="#"
            className="flex shrink-0 items-center gap-2 text-xl font-medium tracking-tight sm:text-[22px] md:gap-2.5 md:text-[23px]"
          >
            <svg viewBox="0 0 22 22" className="size-7 md:size-[34px]">
              <defs>
                <linearGradient
                  id={logoGradientId}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0" stopColor="#eeae8d" />
                  <stop offset="1" stopColor="#c4623f" />
                </linearGradient>
              </defs>

              <rect
                width="22"
                height="22"
                rx="6"
                fill={`url(#${logoGradientId})`}
              />

              <path
                d="M11 4.5a6.5 6.5 0 1 0 0 13z"
                fill="#fff"
              />

              <path
                d="M11 4.5a6.5 6.5 0 0 1 0 13z"
                fill="#fff"
                opacity=".45"
              />
            </svg>

            <span>
              {brand}
              <sup className="ml-0.5 align-super text-[9px]">®</sup>
            </span>
          </a>

          {/* DESKTOP LINKS */}

          <div className="hidden items-center gap-5 md:flex lg:gap-7">
            <ul className="flex items-center gap-6 text-[15px] font-medium text-[#333] lg:gap-7 lg:text-base">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="transition-colors hover:text-black/55"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>

            <LanguageSelector />

            <a
              href="#download"
              className="flex h-11 items-center rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition-colors hover:bg-black/75 lg:text-base"
            >
              Download
            </a>
          </div>

          {/* MOBILE CONTROLS */}

          <div className="flex items-center gap-2 md:hidden">
            <LanguageSelector />

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="grid size-9 place-items-center rounded-full transition-colors hover:bg-black/5"
            >
              <span className="flex w-5 flex-col gap-[5px]">
                <i
                  className={`h-0.5 w-full rounded-full bg-[#222] transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                    }`}
                />
                <i
                  className={`h-0.5 w-full rounded-full bg-[#222] transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                    }`}
                />
              </span>
            </button>
          </div>

          {/* MOBILE DROPDOWN */}

          {menuOpen && (
            <div className="absolute left-0 right-0 top-[calc(100%+10px)] rounded-2xl border border-black/5 bg-white p-3 shadow-lg md:hidden">
              <div className="flex flex-col">
                {links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-[#333] transition-colors hover:bg-[#f4f3f0]"
                  >
                    {link}
                  </a>
                ))}

                <a
                  href="#download"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 flex h-11 items-center justify-center rounded-full bg-[#111] text-sm font-semibold text-white"
                >
                  Download
                </a>
              </div>
            </div>
          )}
        </nav>

        {/* HERO CONTENT */}

        <div className="flex w-full min-w-0 flex-col items-center px-4 text-center sm:px-6">
          <motion.h1
            {...rise(0)}
            className="mt-8 max-w-[700px] text-balance text-[32px] font-normal leading-[1.06] tracking-[-0.04em] sm:mt-10 sm:text-[40px] md:mt-14 md:text-[48px] lg:text-[56px]"
          >
            {brand}: settle up with friends, trips and roommates.
          </motion.h1>

          <motion.p
            {...rise(0.1)}
            className="mt-5 max-w-[580px] text-pretty text-sm leading-[1.45] text-[#666665] sm:mt-6 sm:text-[15px] md:text-[17px] lg:text-lg"
          >
            Log who paid, see who owes and settle up in a tap. Made
            for flatmates, weekend trips, couples and every group in
            between.
          </motion.p>

          {/* STORE BUTTONS */}

          <motion.div
            {...rise(0.2)}
            id="download"
            className="mt-7 flex flex-wrap justify-center gap-2.5 sm:mt-8 md:mt-9 md:gap-3"
          >
            {stores.map((store) => (
              <motion.a
                key={store.label}
                href={store.href}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex h-[48px] items-center gap-2.5 rounded-full bg-black px-4 text-white sm:h-[52px] sm:px-5 md:h-[56px] md:gap-3 md:px-6"
              >
                <span className="text-[20px] [&>svg]:size-[1em] md:text-[26px]">
                  {store.icon}
                </span>

                <span className="flex flex-col text-left">
                  <small className="text-[9.5px] leading-none opacity-90 md:text-[11px]">
                    {store.small}
                  </small>

                  <b className="mt-[3px] text-[15px] font-semibold leading-none md:mt-1 md:text-[19px]">
                    {store.label}
                  </b>
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* PHONE AND ORBIT STAGE */}

        <div
          ref={stageRef}
          className="relative mt-9 w-full min-w-0 overflow-hidden sm:mt-10 md:mt-14"
          style={{
            height: measured ? stageHeight : 0,
          }}
          aria-hidden="true"
        >
          {/* Fixed design canvas, scaled to its parent */}

          <div
            className="absolute left-1/2 top-0 origin-top"
            style={{
              width: STAGE_W,
              height: STAGE_H,
              marginLeft: -STAGE_W / 2,
              transform: `scale(${scale})`,
              visibility: measured ? "visible" : "hidden",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.35,
                ease: [0.2, 0.7, 0.2, 1],
              }}
              className="absolute inset-0"
            >
              <Phone />
              <Orbit />

              {/* TRIP BADGE */}

              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 16,
                  delay: 1.2,
                }}
                className="absolute left-[449px] top-[961px] flex h-[54px] w-[134px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#ff8c5e] to-[#ef6a45] text-2xl font-semibold text-white shadow-[0_12px_28px_rgba(239,106,69,0.4)]"
              >
                <FaSuitcase className="size-5" />
                Trip
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default SplitlyHero;

/* -------------------------------------------------------------------------- */
/* LANGUAGE SELECTOR                                                          */
/* -------------------------------------------------------------------------- */

function LanguageSelector() {
  return (
    <button
      type="button"
      className="flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-black/10 px-2.5 text-xs font-semibold transition-colors hover:bg-black/5 md:h-[46px] md:gap-2 md:px-3 md:text-sm"
      aria-label="Select language"
    >
      <Flag className="size-[22px] md:size-[26px]" />
      EN
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* PHONE MOCKUP                                                               */
/* -------------------------------------------------------------------------- */

function Phone() {
  return (
    <div className="absolute inset-x-0 top-0 h-[1070px] [mask-image:linear-gradient(#000_86%,transparent)]">
      {/* HARDWARE BUTTONS */}

      {[
        [230, 40],
        [325, 90],
        [420, 100],
      ].map(([top, height]) => (
        <i
          key={top}
          className="absolute left-[194px] w-1.5 rounded-l-sm bg-[#1b1b1b]"
          style={{ top, height }}
        />
      ))}

      <i className="absolute left-[832px] top-[380px] h-[150px] w-1.5 rounded-r-sm bg-[#1b1b1b]" />

      {/* PHONE BODY */}

      <div className="absolute left-[200px] top-0 h-[1070px] w-[632px] overflow-hidden rounded-t-[100px] border-[19px] border-b-0 border-[#0d0d0d] bg-[#f6f5f3] shadow-[0_0_0_2px_#3a3a3a]">
        {/* DYNAMIC ISLAND */}

        <span className="absolute left-[211px] top-[18px] h-12 w-[170px] rounded-full bg-black">
          <i className="absolute right-3.5 top-[11px] size-[26px] rounded-full bg-[#1c1c1e]" />
        </span>

        {/* STATUS BAR */}

        <span className="absolute left-[50px] top-[26px] text-[21px] font-semibold leading-[28px]">
          19:12
        </span>

        <span className="absolute right-[59px] top-[29px] flex items-center gap-2.5">
          <svg width="30" height="20" viewBox="0 0 16 10" fill="#111">
            <path d="M0 6h2.5v4H0zM4 4h2.5v6H4zM8 2h2.5v8H8zM12 0h2.5v10H12z" />
          </svg>

          <svg
            width="27"
            height="20"
            viewBox="0 0 13 10"
            fill="none"
            stroke="#111"
            strokeWidth="1.7"
            strokeLinecap="round"
          >
            <path d="M1 3.5a8 8 0 0 1 11 0M3 6a5 5 0 0 1 7 0" />
            <circle cx="6.5" cy="8.3" r=".6" fill="#111" />
          </svg>

          <span className="flex items-center">
            <span className="grid h-[22px] w-[40px] place-items-center rounded-[7px] bg-[#111] text-[16px] font-bold text-white">
              94
            </span>
            <i className="ml-0.5 h-[7px] w-[3px] rounded-r bg-[#111]/40" />
          </span>
        </span>

        {/* FILTER */}

        <span className="absolute left-[23px] top-[91px] flex h-[55px] w-[160px] items-center gap-2.5 rounded-full bg-[#e9e8e5] pl-[14px] text-[21px] font-medium">
          <svg width="24" height="24" viewBox="0 0 14 14">
            <circle cx="7" cy="7" r="6.5" fill="#d3d2cf" />
            <path
              d="M7 .5a6.5 6.5 0 0 1 0 13z"
              fill="#222"
              transform="rotate(135 7 7)"
            />
          </svg>

          Split

          <svg
            width="16"
            height="16"
            viewBox="0 0 10 10"
            fill="none"
            stroke="#222"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M2 3.5l3 3 3-3" />
          </svg>
        </span>

        {/* PROFILE */}

        <span className="absolute right-6 top-[91px] flex gap-1">
          <span className="grid size-[55px] place-items-center rounded-full bg-white">
            <svg
              width="28"
              height="20"
              viewBox="0 0 14 10"
              fill="none"
              stroke="#222"
              strokeWidth="1.2"
            >
              <path d="M1 5s2.2-4 6-4 6 4 6 4-2.2 4-6 4-6-4-6-4z" />
              <circle cx="7" cy="5" r="1.8" />
            </svg>
          </span>

          <span className="flex h-[55px] w-[131px] items-center gap-3 rounded-full bg-white pl-1.5 text-[19px] font-medium">
            <i
              className="size-[44px] rounded-full"
              style={{
                background: face("#6b4a38", "#2b1d16"),
              }}
            />
            Pedro
          </span>
        </span>

        {/* GREETING */}

        <div className="absolute left-6 top-[183px] text-[28px] font-semibold leading-[38px] tracking-[-.01em]">
          Hello, Pedro.
          <span className="block font-medium text-[#a3a3a1]">
            What do you want to split today?
          </span>
        </div>

        {/* BALANCE CARDS */}

        <div className="absolute left-[27px] top-[311px] grid w-[543px] grid-cols-2 gap-[17px]">
          <Balance
            label="Owed to you"
            amount="₹ 8,450.10"
            people="3 people"
          />

          <Balance
            label="You owe"
            amount="₹ 0"
            people="0 people"
            muted
          />
        </div>

        {/* GROUPS */}

        <p className="absolute left-6 top-[525px] text-[21px] font-semibold leading-[26px]">
          Groups
        </p>

        <div className="absolute left-[25px] top-[563px] grid h-[65px] w-[545px] grid-cols-2 items-center rounded-full bg-[#e9e8e5] p-[5px] text-[19px] font-medium">
          <span className="flex h-full items-center justify-center gap-3 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            Open
            <Badge className="bg-gradient-to-br from-[#f3a07f] to-[#ee6c46]">
              2
            </Badge>
          </span>

          <span className="flex items-center justify-center gap-3 text-[#8b8b89]">
            Archived
            <Badge className="bg-[#d3d2cf]">1</Badge>
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BALANCE CARD                                                               */
/* -------------------------------------------------------------------------- */

function Balance({
  label,
  amount,
  people,
  muted = false,
}: {
  label: string;
  amount: string;
  people: string;
  muted?: boolean;
}) {
  return (
    <div className="h-[177px] rounded-[26px] bg-[#e9e8e5] px-1 pb-1">
      <div className="flex h-[63px] items-center justify-between px-[18px] text-[19px] font-medium">
        {label}
        <span className="text-[22px] text-[#b0b0ae]">›</span>
      </div>

      <div className="h-[110px] rounded-[22px] bg-white px-5 pt-[17px] shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <b
          className={`block text-[31px] font-medium leading-[38px] tracking-[-.01em] ${muted ? "text-[#c6c6c4]" : ""
            }`}
        >
          {amount}
        </b>

        <small className="mt-1 block text-[18px] leading-[24px] text-[#b0b0ae]">
          {people}
        </small>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* BADGE                                                                      */
/* -------------------------------------------------------------------------- */

function Badge({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <i
      className={`grid size-[27px] shrink-0 place-items-center rounded-full text-[15px] font-semibold not-italic leading-none text-white ${className}`}
    >
      {children}
    </i>
  );
}

/* -------------------------------------------------------------------------- */
/* ORBIT                                                                      */
/* -------------------------------------------------------------------------- */

const wrapAngle = (angle: number) =>
  ((((angle % 360) + 540) % 360) - 180);

function Orbit() {
  const rotation = useMotionValue(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    let step = 0;
    let controls: ReturnType<typeof animate> | undefined;

    const interval = window.setInterval(() => {
      step += 1;

      controls?.stop();

      controls = animate(
        rotation,
        -step * SPACING,
        {
          duration: 1.4,
          ease: [0.65, 0, 0.35, 1],
        },
      );
    }, 3600);

    return () => {
      window.clearInterval(interval);
      controls?.stop();
    };
  }, [reduceMotion, rotation]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.8 }}
      className="pointer-events-none absolute inset-0"
    >
      <div
        className="absolute left-1/2 h-0 w-0"
        style={{
          top: CARD_CY,
          perspective: PERSPECTIVE,
        }}
      >
        <motion.div
          className="absolute left-0 top-0 transform-3d"
          style={{
            z: -RADIUS,
            rotateY: rotation,
          }}
        >
          {CARDS.map((card, cardIndex) =>
            Array.from({ length: SLICES }, (_, sliceIndex) => {
              const base =
                cardIndex * SPACING +
                ((sliceIndex + 0.5) / SLICES - 0.5) * CARD_DEG;

              return (
                <Slice
                  key={`${cardIndex}-${sliceIndex}`}
                  card={card}
                  index={sliceIndex}
                  base={base}
                  rotation={rotation}
                />
              );
            }),
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* ORBIT SLICE                                                                */
/* -------------------------------------------------------------------------- */

function Slice({
  card,
  index,
  base,
  rotation,
}: {
  card: GroupCard;
  index: number;
  base: number;
  rotation: MotionValue<number>;
}) {
  const shade = useTransform(
    rotation,
    (value) =>
      Math.min(1, Math.abs(wrapAngle(base + value)) / 80) ** 1.4 * 0.5,
  );

  const width = SLICE_W + 0.8;

  return (
    <div
      className="absolute left-0 top-0 overflow-hidden backface-hidden"
      style={{
        width,
        height: CARD_H,
        marginLeft: -width / 2,
        marginTop: -CARD_H / 2,
        transform: `rotateY(${base}deg) translateZ(${RADIUS}px)`,
      }}
    >
      <div
        className="absolute top-0"
        style={{
          left: -index * SLICE_W,
          width: CARD_W,
          height: CARD_H,
        }}
      >
        <GroupCardView card={card} />
      </div>

      <motion.i
        className="absolute inset-0 bg-[#ebebe6]"
        style={{ opacity: shade }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* GROUP CARD                                                                 */
/* -------------------------------------------------------------------------- */

function GroupCardView({ card }: { card: GroupCard }) {
  return (
    <div
      className="relative overflow-hidden rounded-[28px] border border-black/[0.04] bg-white font-sans text-[#121211]"
      style={{
        width: CARD_W,
        height: CARD_H,
      }}
    >
      <i
        className="absolute left-2 top-2 h-[96px] w-[86px] rounded-[18px] border-4 border-white shadow-[0_6px_16px_rgba(0,0,0,0.18)]"
        style={{ background: card.photo }}
      />

      <span className="absolute left-[109px] top-[22px] text-[23px] font-medium leading-[30px]">
        {card.title}
      </span>

      <span className="absolute right-6 top-[22px] text-[26px] leading-none text-[#b5b5b3]">
        ›
      </span>

      <span className="absolute left-[109px] top-[66px] flex -space-x-2">
        {card.avatars.map((avatar, index) => (
          <i
            key={index}
            className="size-8 rounded-full border-2 border-white"
            style={{ background: avatar }}
          />
        ))}
      </span>

      <div className="absolute inset-x-0 top-[112px] border-t border-black/5" />

      <p className="absolute left-[14px] top-[135px] whitespace-nowrap text-[19.5px] leading-8 text-[#8b8b89]">
        {card.pre}{" "}
        <b className="font-medium text-[#121211]">
          {card.strong}
        </b>
      </p>

      <div className="absolute left-[15px] top-[185px] flex gap-[13px] whitespace-nowrap text-[15.5px] text-[#8b8b89]">
        <span className="flex h-[43px] items-center gap-2 rounded-full border border-[#e6e5e2] px-[14px]">
          <ClockIcon />

          Last updated ·{" "}
          <b className="font-medium text-[#121211]">
            {card.when}
          </b>
        </span>

        <span className="flex h-[43px] items-center gap-2 rounded-full border border-[#e6e5e2] px-[14px]">
          <PieIcon />
          {card.pct}
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ICONS                                                                      */
/* -------------------------------------------------------------------------- */

function ClockIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="#8b8b89"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6v4l2.5 1.5" />
    </svg>
  );
}

function PieIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="#8b8b89"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 2.5V10h7.5" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* FLAG                                                                       */
/* -------------------------------------------------------------------------- */

function Flag({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`${uid}-clip`}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${uid}-clip)`}>
        <rect width="24" height="24" fill="#fff" />

        {[0, 1, 2, 3, 4, 5, 6].map((index) => (
          <rect
            key={index}
            y={(index * 2 * 24) / 13}
            width="24"
            height={24 / 13}
            fill="#d9373b"
          />
        ))}

        <rect width="13" height="12.9" fill="#3c3b6e" />
      </g>
    </svg>
  );
}
