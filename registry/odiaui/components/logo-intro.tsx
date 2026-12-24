"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.76, 0, 0.18, 1] as const;
const OUT = [0.22, 1, 0.36, 1] as const;

/** Placeholder logo. Any SVG or <img> works and keeps its own proportions. */
const MARK = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect width="24" height="24" rx="5" fill="#fff" />
    <path d="M12 4a8 8 0 1 0 8 8h-8z" fill="#000" />
    <circle cx="16.5" cy="7.5" r="2.5" fill="#000" />
  </svg>
);

/** Gives any logo a fixed height and a free width. Set the height with className. */
export function LogoBox({ children = MARK, className }: { children?: ReactNode; className?: string }) {
  return (
    <span className={cn("flex [&>*]:h-full [&>*]:w-auto [&>*]:max-w-[60vw] [&>*]:shrink-0 [&>*]:object-contain", className)}>
      {children}
    </span>
  );
}

export type LogoIntroProps = {
  mark?: ReactNode;
  /** Use "" if the logo already contains the name. */
  wordmark?: string;
  /** Fills the frame and settles from a slight zoom as it opens. */
  background?: ReactNode;
  /** Page content. `open` turns true when the frame starts to expand. */
  children: (open: boolean) => ReactNode;
  className?: string;
};

/** Logo is unmasked, the name slides out, then the page opens from the name's position. */
export function LogoIntro({ mark, wordmark = "logoipsum", background, children, className }: LogoIntroProps) {
  const root = useRef<HTMLElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const [stage, setStage] = useState<"mark" | "word" | "box" | "open" | "done">("mark");
  const progress = useMotionValue(0);
  // Size of the section and of the box the frame grows from.
  const size = useRef({ w: 1280, h: 720, bw: 240, bh: 80 });

  const clipPath = useTransform(progress, (p) => {
    const { w, h, bw, bh } = size.current;
    const x = ((w - bw) / 2) * (1 - p);
    const y = ((h - bh) / 2) * (1 - p);
    const radius = 16 * Math.min(1, (1 - p) * 4);
    return `inset(${y}px ${x}px ${y}px ${x}px round ${radius}px)`;
  });
  const zoom = useTransform(progress, [0, 1], [1.18, 1]);

  useEffect(() => {
    if (reduced) {
      progress.set(1);
      return;
    }
    progress.set(0);
    let controls: ReturnType<typeof animate> | undefined;
    const timers = [
      setTimeout(() => setStage("word"), 900),
      setTimeout(() => setStage("box"), 2000),
      setTimeout(() => {
        const el = root.current;
        if (!el) return;
        size.current = { w: el.clientWidth, h: el.clientHeight, bw: word.current?.offsetWidth ?? 240, bh: word.current?.offsetHeight ?? 80 };
        setStage("open");
        controls = animate(progress, 1, { duration: 1.35, ease: EASE, onComplete: () => setStage("done") });
      }, 2450),
    ];
    return () => {
      timers.forEach(clearTimeout);
      controls?.stop();
    };
  }, [reduced, progress]);

  const open = !!reduced || stage === "open" || stage === "done";
  const showMark = stage === "mark" || stage === "word" || !wordmark;

  return (
    <section ref={root} className={cn("relative w-full overflow-hidden bg-black text-white", className)}>
      <motion.div className="relative" style={{ clipPath, visibility: open ? "visible" : "hidden" }}>
        <motion.div className="absolute inset-0" style={{ scale: zoom }}>
          {background}
        </motion.div>
        <div className="relative">{children(open)}</div>
      </motion.div>

      {!reduced && stage !== "done" && (
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center" animate={{ opacity: stage === "open" ? 0 : 1 }} transition={{ duration: 0.45 }}>
          <motion.span className="block shrink-0 overflow-hidden" initial={{ width: "auto", marginRight: 12 }} animate={{ width: showMark ? "auto" : 0, marginRight: showMark && wordmark ? 12 : 0 }} transition={{ duration: 0.55, ease: OUT }}>
            <span ref={wordmark ? undefined : word} className="block">
              <motion.span className="block" initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.15 }} animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }} transition={{ duration: 0.8, ease: EASE }}>
                <LogoBox className="h-[clamp(3.5rem,10vw,6rem)]">{mark}</LogoBox>
              </motion.span>
            </span>
          </motion.span>
          <motion.span className="block overflow-hidden" initial={{ width: 0 }} animate={{ width: stage === "mark" || !wordmark ? 0 : "auto" }} transition={{ duration: 0.7, ease: EASE }}>
            <span ref={wordmark ? word : undefined} className="flex h-[clamp(3.5rem,10vw,6rem)] items-center whitespace-nowrap px-[0.45em] text-[clamp(1.75rem,6vw,3.75rem)] font-extrabold tracking-tight">
              {wordmark}
            </span>
          </motion.span>
        </motion.div>
      )}
    </section>
  );
}

export default LogoIntro;
