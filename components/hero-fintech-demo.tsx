"use client";

import { Hero } from "@/registry/odiaui/hero-fintech/hero";

export function HeroFintechDemo() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-xl border border-line bg-white text-neutral-950 sm:h-[520px]">
      <div
        className="absolute left-1/2 top-0 origin-top -translate-x-1/2 scale-[0.42] sm:scale-[0.52]"
        style={{ width: "1280px" }}
      >
        <Hero />
      </div>
    </div>
  );
}
