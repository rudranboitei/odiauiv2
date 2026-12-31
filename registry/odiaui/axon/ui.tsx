"use client";
import { motion, useReducedMotion } from "motion/react";

export const Btn = ({ children, blue, href = "#access", className = "" }: { children: React.ReactNode; blue?: boolean; href?: string; className?: string }) => (
  <a href={href} className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-[13px] font-medium transition hover:-translate-y-0.5 active:scale-95 ${blue ? "bg-blue-600 text-white hover:bg-blue-500" : "bg-neutral-100 text-neutral-950 hover:bg-white"} ${className}`}>{children}</a>
);

export const Reveal = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export const Label = ({ children }: { children: string }) => <h2 className="border-b border-white/10 pb-4 text-[13px] font-medium text-white">{children}</h2>;

// Drafting registration cross marking where a rule meets the frame.
export function Joint({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 14 14" className={`pointer-events-none absolute size-3.5 -translate-x-1/2 -translate-y-1/2 text-white/75 ${className}`}>
      <path d="M7 0v14M0 7h14" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

// Continuous hairline rails down the sheet.
function Rails() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="relative mx-auto h-full w-[calc(100%-2rem)] max-w-5xl">
        <span className="absolute inset-y-0 left-0 w-px bg-white/10" />
        <span className="absolute inset-y-0 right-0 w-px bg-white/10" />
      </div>
    </div>
  );
}

// Hatched seam between sections: dotted guides, corner crosses, and a hatched band.
function Seam() {
  return (
    <div aria-hidden className="relative h-[72px]">
      <div className="relative mx-auto h-full w-[calc(100%-2rem)] max-w-5xl">
        <span className="draft-guide absolute left-0 top-0 h-[18px] w-px text-white/30" />
        <span className="draft-guide absolute right-0 top-0 h-[18px] w-px text-white/30" />
        <span className="draft-guide absolute bottom-0 left-0 h-[18px] w-px text-white/30" />
        <span className="draft-guide absolute bottom-0 right-0 h-[18px] w-px text-white/30" />
        <div className="draft-hatch absolute inset-x-0 top-[18px] h-[36px] text-white/15" />
        <Joint className="left-0 top-[18px]" />
        <Joint className="left-full top-[18px]" />
        <Joint className="left-0 top-[54px]" />
        <Joint className="left-full top-[54px]" />
      </div>
    </div>
  );
}

export function Frame({ as: Tag = "section", seam = false, className = "", bodyClassName = "", innerClassName = "mx-auto max-w-5xl px-6", id, children }: {
  as?: React.ElementType;
  seam?: boolean;
  className?: string;
  bodyClassName?: string;
  innerClassName?: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag id={id} className={`relative ${className}`}>
      {seam && <Seam />}
      <div className={`relative ${bodyClassName}`}>
        <div className={innerClassName}>{children}</div>
        <Rails />
      </div>
    </Tag>
  );
}

// Isometric slabs drawn as SVG; `lit` picks the accent slab(s)
export function Iso({ lit = 1, dark = false }: { lit?: number | number[]; dark?: boolean }) {
  const litSet = new Set(Array.isArray(lit) ? lit : [lit]);
  const slabs = [[200, 70, 40], [110, 122, 22], [290, 122, 64], [200, 174, 30]];
  const base = dark ? ["#171717", "#111111", "#0d0d0d", "#a1a1aa"] : ["#fff", "#f4f4f5", "#e4e4e7", "#a1a1aa"];
  const on = dark ? ["#1d4ed8", "#1e40af", "#1e3a8a", "#93c5fd"] : ["#dbeafe", "#bfdbfe", "#93c5fd", "#3b82f6"];
  return (
    <svg viewBox="0 0 400 250" className="w-full max-w-md" aria-hidden>
      {slabs.map(([x, y, h], i) => {
        const [top, l, r, s] = litSet.has(i) ? on : base;
        return (
          <motion.g key={i} stroke={s} strokeLinejoin="round" initial={{ y: -16, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.12, type: "spring", bounce: 0.3 }}>
            <path d={`M${x - 70} ${y}l70 40v${h}l-70-40z`} fill={l} />
            <path d={`M${x + 70} ${y}l-70 40v${h}l70-40z`} fill={r} />
            <path d={`M${x} ${y - 40}l70 40-70 40-70-40z`} fill={top} />
          </motion.g>
        );
      })}
    </svg>
  );
}
