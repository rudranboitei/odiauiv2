"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { FaApple, FaGooglePlay, FaSuitcase } from "react-icons/fa";
import { cssArt, duo } from "./splitly-art";
import {
  ClipIn,
  EASE,
  Mask,
  RevealText,
  usePageReady,
} from "./splitly-motion";
import { TransitionLink } from "./splitly-transition";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export type SplitlyNavLink = { label: string; href: string };

export type SplitlyHeroProps = {
  brand?: string;
  /** Plain strings become "#slug" anchors. Objects take any href. */
  links?: (string | SplitlyNavLink)[];
  iosHref?: string;
  androidHref?: string;
  iosIcon?: ReactNode;
  androidIcon?: ReactNode;
  className?: string;
};

const DEFAULT_LINKS: SplitlyNavLink[] = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "The app", href: "#app" },
  { label: "FAQs", href: "#faq" },
  { label: "About", href: "/about" },
];

const toLink = (link: string | SplitlyNavLink): SplitlyNavLink =>
  typeof link === "string"
    ? { label: link, href: `#${link.toLowerCase().replace(/\s+/g, "-")}` }
    : link;

/* -------------------------------------------------------------------------- */
/* Design constants (the phone + orbit stage is a fixed canvas, scaled)       */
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

/** Flat placeholder portrait: background tone + shoulder tone (no gradients). */
const face = (bg: string, shade: string) => cssArt(duo(bg, shade));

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


/* -------------------------------------------------------------------------- */
/* Main component                                                             */
/* -------------------------------------------------------------------------- */

export function SplitlyHero({
  brand = "Splitly",
  links = DEFAULT_LINKS,
  iosHref = "#",
  androidHref = "#",
  iosIcon = <FaApple />,
  androidIcon = <FaGooglePlay />,
  className = "",
}: SplitlyHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(1);
  const [measured, setMeasured] = useState(false);
  const ready = usePageReady();

  /* the phone sinks slightly slower than the page scrolls */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  /* ---------------------------------------------------------------------- */
  /* Parent-based responsive scaling                                        */
  /* ---------------------------------------------------------------------- */

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;

    const update = (width: number) => {
      if (!width) return;
      setScale(Math.min(1, width / STAGE_W));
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
    { small: "Download on the", label: "App Store", href: iosHref, icon: iosIcon },
    { small: "Get it on", label: "Google Play", href: androidHref, icon: androidIcon },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className={[
          "relative flex w-full min-w-0 flex-col items-center",
          "overflow-x-clip bg-paper pt-24 text-ink antialiased md:pt-28",
          className,
        ].join(" ")}
      >
        <SplitlyNav brand={brand} links={links.map(toLink)} />

        {/* HERO CONTENT */}

        <div className="page-container flex flex-col items-center text-center">
          <RevealText
            as="h1"
            delay={0.1}
            className="type-display mt-6 max-w-[19ch] md:mt-10"
          >
            {`${brand}: settle up with friends, trips and roommates.`}
          </RevealText>

          <Mask delay={0.35} className="mt-6 max-w-[34rem]">
            <p className="type-lead text-sub">
              Log who paid, see who owes and settle up in a tap. Made for
              flatmates, weekend trips, couples and every group in between.
            </p>
          </Mask>

          <Mask delay={0.5} className="mt-8 md:mt-10">
            <div id="download" className="flex flex-wrap justify-center gap-3">
              {stores.map((store) => (
                <motion.a
                  key={store.label}
                  href={store.href}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15, ease: EASE.out }}
                  className="flex h-14 items-center gap-3 rounded-full bg-ink px-6 text-white transition-colors duration-200 hover:bg-accent"
                >
                  <span className="text-[1.625rem] [&>svg]:size-[1em]" aria-hidden>
                    {store.icon}
                  </span>
                  <span className="flex flex-col text-left">
                    <small className="type-micro opacity-80">{store.small}</small>
                    <b className="mt-1 text-[1.1875rem] font-semibold leading-none tracking-[-0.01em]">
                      {store.label}
                    </b>
                  </span>
                </motion.a>
              ))}
            </div>
          </Mask>
        </div>

        {/* PHONE AND ORBIT STAGE */}

        <div
          ref={stageRef}
          className="relative mt-12 w-full min-w-0 overflow-hidden md:mt-16"
          style={{ height: measured ? stageHeight : 0 }}
          aria-hidden="true"
        >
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
            <motion.div style={{ y: stageY }} className="absolute inset-0">
              <ClipIn delay={0.55} duration={1.3} wrapperClassName="absolute inset-0" className="absolute inset-0">
                <Phone />
                <Orbit />

                {/* TRIP BADGE */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={ready ? { opacity: 1, scale: 1 } : undefined}
                  transition={{ duration: 0.6, delay: 1.7, ease: EASE.out }}
                  className="absolute left-[449px] top-[961px] flex h-[54px] w-[134px] items-center justify-center gap-2 rounded-full bg-accent-bright text-2xl font-semibold text-white"
                >
                  <FaSuitcase className="size-5" />
                  Trip
                </motion.div>
              </ClipIn>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default SplitlyHero;

/* -------------------------------------------------------------------------- */
/* NAVIGATION                                                                 */
/* -------------------------------------------------------------------------- */

export function SplitlyNav({
  brand = "Splitly",
  links = DEFAULT_LINKS,
}: {
  brand?: string;
  links?: SplitlyNavLink[];
}) {
  const uid = useId();
  const ready = usePageReady();
  const { scrollY } = useScroll();

  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);

  /* hides while you read down, comes back the moment you scroll up */
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y < 120 || y < prev - 2) setHidden(false);
    else if (y > prev + 2) {
      setHidden(true);
      setMenuOpen(false);
    }
  });

  return (
    <motion.header
      initial={{ y: "-170%" }}
      animate={{ y: ready && !hidden ? "0%" : "-170%" }}
      transition={{ duration: 0.6, ease: EASE.out }}
      className="fixed inset-x-0 top-3 z-50 px-3 md:top-5"
    >
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-14 w-full max-w-[920px] items-center justify-between rounded-full bg-white pl-5 pr-2 shadow-[0_2px_14px_rgba(18,18,17,0.06)] md:h-16 md:pl-7 md:pr-2.5"
      >
        {/* BRAND */}

        <TransitionLink
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-md text-xl font-semibold tracking-[-0.03em]"
        >
          <svg viewBox="0 0 22 22" className="size-8" aria-hidden>
            <rect width="22" height="22" rx="6" fill="#ef6a45" />
            <path d="M11 4.5a6.5 6.5 0 1 0 0 13z" fill="#fff" />
            <path d="M11 4.5a6.5 6.5 0 0 1 0 13z" fill="#fff" opacity=".45" />
          </svg>
          {brand}
        </TransitionLink>

        {/* DESKTOP LINKS: one pill glides between them */}

        <ul
          className="hidden items-center md:flex"
          onMouseLeave={() => setHover(null)}
        >
          {links.map((link, i) => (
            <li key={link.label}>
              <TransitionLink
                href={link.href}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="type-label relative block rounded-full px-4 py-2.5 text-ink"
              >
                {hover === i && (
                  <motion.span
                    layoutId={`${uid}-pill`}
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-black/[0.06]"
                    transition={{ duration: 0.35, ease: EASE.out }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </TransitionLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageButton />
          <TransitionLink
            href="#download"
            className="type-label flex h-11 items-center rounded-full bg-ink px-6 text-white transition-colors duration-200 hover:bg-accent"
          >
            Download
          </TransitionLink>
        </div>

        {/* MOBILE CONTROLS */}

        <div className="flex items-center gap-1 md:hidden">
          <LanguageButton />
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls={`${uid}-menu`}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-full transition-colors hover:bg-black/5"
          >
            <span className="relative block h-3 w-5">
              <motion.i
                className="absolute left-0 top-0 h-0.5 w-full rounded-full bg-ink"
                animate={menuOpen ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.3, ease: EASE.out }}
              />
              <motion.i
                className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-ink"
                animate={menuOpen ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.3, ease: EASE.out }}
              />
            </span>
          </button>
        </div>

        {/* MOBILE MENU */}

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id={`${uid}-menu`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE.out }}
              className="absolute inset-x-0 top-[calc(100%+8px)] rounded-3xl bg-white p-2 shadow-[0_8px_30px_rgba(18,18,17,0.12)] md:hidden"
            >
              <ul className="flex flex-col">
                {links.map((link) => (
                  <li key={link.label}>
                    <TransitionLink
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="type-label block rounded-2xl px-4 py-3.5 transition-colors hover:bg-surface"
                    >
                      {link.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
              <TransitionLink
                href="#download"
                onClick={() => setMenuOpen(false)}
                className="type-label mt-1 flex h-12 items-center justify-center rounded-full bg-ink text-white"
              >
                Download
              </TransitionLink>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}

function LanguageButton() {
  return (
    <button
      type="button"
      aria-label="Select language"
      className="type-label flex h-11 shrink-0 items-center gap-2 rounded-full border border-hairline px-3 transition-colors hover:bg-black/5"
    >
      <Flag className="size-6" />
      EN
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* PHONE MOCKUP                                                               */
/* -------------------------------------------------------------------------- */

function Phone() {
  return (
    <div className="absolute inset-x-0 top-0 h-[1070px]">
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
            <Badge className="bg-accent-bright">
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
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const ready = usePageReady();

  /* turns one card every few seconds, only while it is on screen */
  useEffect(() => {
    if (reduceMotion || !inView || !ready) return;

    let step = Math.round(-rotation.get() / SPACING);

    const interval = window.setInterval(() => {
      step += 1;
      animate(rotation, -step * SPACING, {
        duration: 1.5,
        ease: EASE.inOut,
      });
    }, 3600);

    return () => window.clearInterval(interval);
  }, [reduceMotion, inView, ready, rotation]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0">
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
    </div>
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
        className="absolute inset-0 bg-paper"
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
