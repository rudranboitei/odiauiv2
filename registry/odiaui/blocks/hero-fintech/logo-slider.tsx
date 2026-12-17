"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export type SliderLogo = { name: string; mark?: ReactNode };

const mark = (d: ReactNode) => (
  <svg aria-hidden viewBox="0 0 28 28" className="size-[30px]">{d}</svg>
);

/** Placeholder logos. Swap `mark` for SVGs from logoipsum.com (or pass your own `logos`). */
export const defaultLogos: SliderLogo[] = [
  { name: "Orbitly", mark: mark(<><circle cx="14" cy="14" r="11" fill="none" stroke="currentColor" strokeWidth="3" /><circle cx="14" cy="14" r="4" fill="currentColor" /></>) },
  { name: "Peakline", mark: mark(<path d="M3 22L14 4l11 18z" fill="currentColor" />) },
  { name: "Blockly", mark: mark(<><rect x="3" y="3" width="10" height="10" rx="3" fill="currentColor" /><rect x="15" y="15" width="10" height="10" rx="3" fill="currentColor" /></>) },
  { name: "Wavely", mark: mark(<path d="M3 14c4-10 8 10 11 0s8 10 11 0" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />) },
  { name: "Sparkle", mark: mark(<path d="M14 2l3.5 8.5L26 14l-8.5 3.5L14 26l-3.5-8.5L2 14l8.5-3.5z" fill="currentColor" />) },
  { name: "Plusone", mark: mark(<><rect x="3" y="12" width="22" height="4" rx="2" fill="currentColor" /><rect x="12" y="3" width="4" height="22" rx="2" fill="currentColor" /></>) },
];

export function LogoSlider({
  title = "Trusted by the region’s most ambitious innovators",
  logos = defaultLogos,
  duration = 30,
}: {
  title?: string;
  logos?: SliderLogo[];
  duration?: number;
}) {
  const reduce = useReducedMotion();
  const row = (k: string) =>
    logos.map((l) => (
      <span key={`${k}-${l.name}`} className="mx-7 inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xl font-bold tracking-tight text-neutral-600 sm:mx-11 sm:text-2xl">
        {l.mark}
        {l.name}
      </span>
    ));

  return (
    <section className="py-16 md:py-20">
      <p className="mb-10 px-5 text-center text-xl text-neutral-700 sm:text-2xl md:mb-11">{title}</p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <motion.div
          className="flex w-max"
          animate={reduce ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration, ease: "linear", repeat: Infinity }}
        >
          {row("a")}
          {row("b")}
        </motion.div>
      </div>
    </section>
  );
}
