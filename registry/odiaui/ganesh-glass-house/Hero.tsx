/* eslint-disable @next/next/no-img-element */
import { getAsset } from "@/lib/assets";
import { Cta } from "./styles";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[max(100svh,680px)] flex-col overflow-hidden bg-[#0b1020] text-white after:absolute after:inset-0 after:content-[''] after:bg-[rgba(6,10,24,.3)] after:bg-[image:linear-gradient(90deg,rgba(6,10,24,.95)_0,rgba(6,10,24,.84)_40%,rgba(6,10,24,.5)_72%,rgba(6,10,24,.28)_100%),linear-gradient(180deg,rgba(6,10,24,.6)_0,transparent_26%),linear-gradient(0deg,rgba(6,10,24,.55),transparent_32%)]"
    >
      <img
        src={getAsset("templates/ganesh-glass-house/images/hero.svg")}
        alt="Ganesh Glass House store and warehouse in Oakridge"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[64%_50%] will-change-transform animate-gh-kb-1 motion-reduce:animate-none!"
      />

      {/* faint vertical grid lines, same as the rest of the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 inset-x-[var(--pad)] z-[1] border-r border-r-[rgba(255,255,255,.12)] bg-[image:linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] bg-[size:25%_100%]"
      />

      <div className="relative z-2 mx-auto flex w-full max-w-[1824px] flex-1 items-start px-5 min-[900px]:px-12">
        <div className="max-w-[920px] pt-32 pb-20 [text-shadow:0_2px_24px_rgba(0,0,0,.45)] min-[900px]:pt-[168px] min-[900px]:pb-24">
          <span className="relative mb-6 inline-block overflow-hidden rounded-full bg-[rgba(255,255,255,.16)] px-4 py-2 text-[14px] opacity-0 backdrop-blur-[8px] animate-gh-up-4 motion-reduce:opacity-100 motion-reduce:animate-none! after:absolute after:inset-y-0 after:left-0 after:w-[40%] after:bg-[image:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent)] after:content-[''] after:animate-gh-shine-1 motion-reduce:after:animate-none!">
            Open Every Day · 9 AM – 8 PM
          </span>

          <h1 className="mb-6 text-[length:clamp(44px,6.6vw,96px)] font-medium leading-[1.04] tracking-[-.05em] opacity-0 animate-gh-up-1 motion-reduce:opacity-100 motion-reduce:animate-none!">
            Glass and building materials in Oakridge
          </h1>

          <p className="mb-8 max-w-[620px] text-[18px] leading-[1.45] opacity-[.92] animate-gh-up-5 min-[1200px]:text-[20px] motion-reduce:animate-none!">
            Ganesh Glass House is a glass and building materials store on 240 Market Street, Oakridge, supplying homes and
            businesses.
          </p>

          <Cta
            href="#enquiry"
            label="Get a free quote"
            light
            glow
            className="opacity-0 animate-gh-up-3 motion-reduce:opacity-100 motion-reduce:animate-none!"
          />

          <div className="mt-9 flex items-center gap-3.5 text-[15px] opacity-0 animate-gh-up-6 motion-reduce:opacity-100 motion-reduce:animate-none!">
            <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white">
              <span className="bg-[image:conic-gradient(from_-45deg,#ea4335_0_25%,#4285f4_0_50%,#34a853_0_75%,#fbbc04_0)] bg-clip-text text-[28px] font-bold leading-[1] text-transparent">
                G
              </span>
            </span>
            <div>
              <span className="tracking-[2px] text-[#fbbc04]">★★★★</span>
              <span className="opacity-[.45]!">★</span> <span className="opacity-[.75]!">3.7/5</span>
              <div>7 reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
