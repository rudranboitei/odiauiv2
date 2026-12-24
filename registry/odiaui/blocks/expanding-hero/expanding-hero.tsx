"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export type ExpandingHeroProps = {
  brand?: string;
  title?: ReactNode;
  /** Background: an <img>, <video> or any element that fills the frame. */
  media?: ReactNode;
  /** Small cards shown bottom-right after the reveal. */
  cards?: ReactNode[];
  className?: string;
};

const EASE = [0.76, 0, 0.24, 1] as const;

export function ExpandingHero({
  brand = "ODIAUI",
  title = "Your trusted partner in building bold interfaces",
  media,
  cards = ["Components", "Blocks"],
  className = "",
}: ExpandingHeroProps) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<"mark" | "word" | "open">("mark");

  useEffect(() => {
    if (reduced) return setPhase("open");
    const a = setTimeout(() => setPhase("word"), 600);
    const b = setTimeout(() => setPhase("open"), 1600);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [reduced]);

  const open = phase === "open";

  return (
    <section className={`relative h-svh min-h-[600px] overflow-hidden bg-neutral-950 text-white ${className}`}>
      <motion.div
        className="absolute inset-0"
        initial={{ clipPath: "inset(49% 47% 49% 47% round 8px)", opacity: 0 }}
        animate={open ? { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1 } : {}}
        transition={{ duration: reduced ? 0 : 1.2, ease: EASE }}
      >
        {media ?? (
          <div className="size-full bg-[radial-gradient(ellipse_at_65%_55%,#64748b,#1e293b_45%,#020617)]" />
        )}
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      <motion.div
        className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center rounded-md border border-white/80 p-1"
        animate={{ opacity: open ? 0 : 1 }}
      >
        <span className="grid size-6 place-items-center rounded-sm bg-white text-sm font-bold text-black">{brand[0]}</span>
        <motion.span
          className="overflow-hidden whitespace-nowrap text-sm font-medium tracking-wider"
          initial={{ width: 0 }}
          animate={{ width: phase === "mark" ? 0 : "auto" }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <span className="px-2">{brand}</span>
        </motion.span>
      </motion.div>

      <motion.div
        className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10"
        initial={{ opacity: 0, y: 24 }}
        animate={open ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: reduced ? 0 : 0.8, duration: reduced ? 0 : 0.7 }}
      >
        <span className="text-sm font-semibold tracking-wider">{brand}</span>
        <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{title}</h1>
        <div className="flex justify-end gap-3">
          {cards.map((card, i) => (
            <div key={i} className="flex h-24 w-40 items-end rounded-md bg-white/15 p-3 text-sm backdrop-blur">
              {card}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default ExpandingHero;
