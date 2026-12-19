"use client";

import { useRef } from "react";

const TONES = ["bg-[#27401f] text-white", "bg-[#3d5a2a] text-white", "bg-[#a3bc82] text-[#1c2e14]", "bg-[#d6e2bf] text-[#1c2e14]"];

const DEFAULT_TEAM: [string, string][] = [
  ["Priyanka Behera", "Co-founder and CEO"],
  ["Soumya Panda", "Co-founder and CTO"],
  ["Debasis Jena", "Head of compliance"],
  ["Riya Mohanty", "Design lead"],
  ["Arjun Das", "Engineering"],
  ["Kiran Patra", "Payments infrastructure"],
  ["Ananya Mishra", "Customer support"],
  ["Tanmay Sahu", "Developer experience"],
];

export function TeamCarousel({ people = DEFAULT_TEAM }: { people?: [string, string][] }) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  const btn = "grid size-11 place-items-center rounded-xl bg-neutral-950 text-white transition-colors hover:bg-[#27401f]";
  return (
    <div className="grid gap-8 bg-white px-5 py-16 text-neutral-950 lg:grid-cols-[280px_1fr] lg:gap-10">
      <div className="flex flex-col justify-between gap-8">
        <div>
          <h2 className="text-[36px] leading-[1.08] sm:text-[44px]">The people who drive our success</h2>
          <p className="mt-4 max-w-[30ch] text-[15px] leading-relaxed text-neutral-600">
            Engineers, bankers and designers who have all run payroll the hard way.
          </p>
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous" onClick={() => scroll(-1)} className={btn}>
            <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" aria-label="Next" onClick={() => scroll(1)} className={btn}>
            <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
      <ul
        ref={ref}
        className="-mr-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pr-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        data-lenis-prevent
      >
        {people.map(([n, r], i) => (
          <li
            key={n}
            className={`relative flex aspect-[3/4] w-[240px] shrink-0 snap-start flex-col justify-between rounded-3xl p-5 sm:w-[270px] ${TONES[i % 4]}`}
          >
            <span className="grid size-9 place-self-end place-items-center rounded-lg bg-neutral-950 text-[#a3bc82]">
              <svg aria-hidden viewBox="0 0 24 24" className="size-4 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </span>
            <p className="font-display text-[88px] font-[350] leading-none tracking-[-0.02em] opacity-90">
              {n
                .split(" ")
                .map((w) => w[0])
                .join("")}
            </p>
            <div>
              <p className="text-sm opacity-70">{r}</p>
              <p className="font-display text-2xl font-[350]">{n}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
