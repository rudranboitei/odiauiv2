"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const color = useTransform(progress, range, ["#b9c2aa", "#0a0a0a"]);
  return <motion.span style={{ color }} className="mr-[0.26em] inline-block">{word}</motion.span>;
}

export function Cta({
  eyebrow = "Ready when you are",
  text = "Move money with a team that’s built to match your pace and exceed your expectations.",
  label = "Book a Call",
  sublabel = "Let’s talk about your business",
  href = "#",
  avatar = (
    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#4f7036] to-[#27401f] text-sm font-semibold text-white">
      RM
    </span>
  ),
}: {
  eyebrow?: string;
  text?: string;
  label?: string;
  sublabel?: string;
  href?: string;
  avatar?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const words = text.split(" ");

  return (
    <section id="contact" className="scroll-mt-24 bg-white px-4 py-12 text-neutral-950 sm:px-6 md:py-20">
      <div
        ref={ref}
        className="mx-auto max-w-[1280px] rounded-[28px] border border-black/[0.06] bg-[radial-gradient(60%_50%_at_50%_0,#fffbe0_0,transparent_70%),linear-gradient(#f6f6f8,#eef3e2_65%,#e2ebd0)] px-5 py-16 text-center sm:px-10 sm:py-24 lg:rounded-[36px]"
      >
        <div className="mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-[#27401f]">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            {eyebrow}
          </span>

          <p className="mt-6 text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
            {words.map((w, i) => {
              const start = (i / words.length) * 0.75;
              return <Word key={i} word={w} range={[start, start + 0.22]} progress={scrollYProgress} />;
            })}
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href={href}
              className="group inline-flex max-w-full items-center gap-3 rounded-full bg-neutral-950 p-1.5 pr-6 text-left text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.16),0_14px_32px_rgb(10_10_10/0.2)] ring-1 ring-black/50 transition-transform duration-300 hover:-translate-y-0.5"
            >
              {avatar}
              <span className="min-w-0 leading-tight">
                <span className="flex items-center gap-1.5 text-[15px] font-medium">
                  {label}
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    className="size-4 shrink-0 fill-none stroke-current transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 12h16M14 6l6 6-6 6" />
                  </svg>
                </span>
                <span className="block truncate text-xs text-white/55">{sublabel}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
