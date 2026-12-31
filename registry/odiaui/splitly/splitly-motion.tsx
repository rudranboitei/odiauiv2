"use client";

import {
  createContext,
  useContext,
  useRef,
  type ElementType,
  type ReactNode,
} from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
} from "motion/react";

/* ------------------------------------------------------------------ */
/* One motion language                                                  */
/*                                                                      */
/*  - Text rises out of a mask (RevealText, Mask)                       */
/*  - Panels are lifted into view like a curtain (ClipIn)               */
/*  - Pages are covered and uncovered by one flat panel (transition)    */
/*  - Everything else is state change: it only moves when you act.      */
/* ------------------------------------------------------------------ */

export const EASE = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.76, 0, 0.24, 1],
} as const;

/** false while the page curtain is still covering the screen */
export const PageReadyContext = createContext(true);
export const usePageReady = () => useContext(PageReadyContext);

/** true once the element has entered the viewport AND the page curtain has lifted */
export function useReveal(margin = "-8% 0px") {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: margin as never });
  const ready = usePageReady();
  const reduced = useReducedMotion();
  return { ref, show: Boolean(reduced) || (inView && ready), reduced: Boolean(reduced) };
}

type TextTag = "h1" | "h2" | "h3" | "p" | "span";

/** Headline reveal: every word rises out of its own mask. */
export function RevealText({
  children,
  as = "p",
  className = "",
  delay = 0,
  stagger = 0.05,
  id,
}: {
  children: string;
  as?: TextTag;
  className?: string;
  delay?: number;
  stagger?: number;
  id?: string;
}) {
  const Tag = as as ElementType;
  const { ref, show, reduced } = useReveal();
  const words = children.split(" ");

  return (
    <Tag ref={ref} id={id} aria-label={children} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden>
          <span className="inline-block overflow-hidden pb-[0.14em] align-top -mb-[0.14em]">
            <motion.span
              className="rv-word inline-block will-change-transform"
              initial={reduced ? false : { y: "115%" }}
              animate={{ y: show ? "0%" : "115%" }}
              transition={{
                duration: reduced ? 0 : 0.9,
                delay: reduced ? 0 : delay + i * stagger,
                ease: EASE.out,
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Block reveal: a block slides up out of a slot. Use for paragraphs and button rows. */
export function Mask({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, show, reduced } = useReveal();
  return (
    <div ref={ref} className={className}>
      {/* the bleed keeps focus rings and shadows from being clipped */}
      <div className="-m-2 overflow-hidden p-2">
        <motion.div
          className="rv-word"
          initial={reduced ? false : { y: "110%" }}
          animate={{ y: show ? "0%" : "110%" }}
          transition={{ duration: reduced ? 0 : 1, delay: reduced ? 0 : delay, ease: EASE.out }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}

/** Panel reveal: the panel is lifted up into view, clipped from the bottom. */
export function ClipIn({
  children,
  className = "",
  wrapperClassName = "",
  delay = 0,
  duration = 1.2,
}: {
  children: ReactNode;
  /** visual classes: background, radius, shadow */
  className?: string;
  /** layout classes: margins, grid placement, positioning */
  wrapperClassName?: string;
  delay?: number;
  duration?: number;
}) {
  // The observer sits on an unclipped wrapper: browsers treat an element's own
  // clip-path as "not visible", so it could never report itself as in view.
  const { ref, show, reduced } = useReveal("-4% 0px");
  return (
    <div ref={ref} className={wrapperClassName}>
      <motion.div
        className={`rv-clip ${className}`}
        initial={reduced ? false : { clipPath: "inset(100% -10% -10% -10%)", y: 56 }}
        animate={
          show
            ? { clipPath: "inset(-10% -10% -10% -10%)", y: 0 }
            : { clipPath: "inset(100% -10% -10% -10%)", y: 56 }
        }
        transition={{ duration: reduced ? 0 : duration, delay: reduced ? 0 : delay, ease: EASE.out }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Thin reading-progress line at the top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-accent-bright"
    />
  );
}
