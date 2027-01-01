"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { getAsset } from "@/lib/assets";
import { LogoBox, LogoIntro } from "@/components/ui/logo-intro";

export type ExpandingHeroProps = {
  mark?: ReactNode;
  wordmark?: string;
  title?: string;
  description?: string;
  videoSrc?: string | string[];
  poster?: string;
  links?: { label: string; href: string }[];
  applyLink?: { label: string; href: string };
  exploreLink?: { label: string; href: string };
  className?: string;
};

/** Students walking through campus gardens. 720p first, 360p as the fallback. */
const VIDEO = [
  getAsset("blocks/expanding-hero/videos/hero-720.mp4"),
  getAsset("blocks/expanding-hero/videos/hero-360.mp4"),
];
const POSTER = getAsset("blocks/expanding-hero/images/poster.jpg");

const LINKS = [
  { label: "Courses", href: "#courses" },
  { label: "Admissions", href: "#admissions" },
  { label: "Campus life", href: "#campus" },
];

const FONT = '"Instrument Sans", ui-sans-serif, system-ui, sans-serif';
const DISPLAY = '"Lilita One", "Arial Rounded MT Bold", ui-rounded, system-ui, sans-serif';
const FONTS = "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&family=Lilita+One&display=swap";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={`size-4 shrink-0 ${className}`}>
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

export function ExpandingHero({
  mark,
  wordmark = "logoipsum",
  title = "Learn it by doing",
  description = "Admissions for 2027 are open. Small classes, working labs and projects from the first term.",
  videoSrc = VIDEO,
  poster = POSTER,
  links = LINKS,
  applyLink = { label: "Apply now", href: "#apply" },
  exploreLink = { label: "Explore courses", href: "#courses" },
  className = "",
}: ExpandingHeroProps) {
  const reduced = useReducedMotion();

  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (!menu) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menu]);

  // Two balanced headline lines, on every screen size.
  const words = title.split(" ");
  const half = Math.ceil(words.length / 2);
  const lines = [words.slice(0, half).join(" "), words.slice(half).join(" ")].filter(Boolean);

  const video = (
    <>
      <video poster={poster} autoPlay={!reduced} muted loop playsInline preload="auto" aria-hidden="true" className="size-full object-cover">
        {[videoSrc].flat().map((src) => (
          <source key={src} src={src} type="video/mp4" />
        ))}
      </video>
      {/* Darkens only where text sits, so the middle of the film stays clear. */}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.88)_0%,rgb(0_0_0/0.55)_34%,rgb(0_0_0/0.12)_62%,rgb(0_0_0/0.5)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_100%,rgb(0_0_0/0.5),transparent_70%)]" />
    </>
  );

  return (
    <div style={{ fontFamily: FONT }}>
      <link rel="stylesheet" href={FONTS} precedence="default" />
      <LogoIntro mark={mark} wordmark={wordmark} background={video}>
        {(open) => {
          const enter = (delay: number) => ({
            initial: { opacity: 0, y: 20 },
            animate: open ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
            transition: { duration: reduced ? 0 : 0.9, delay: reduced ? 0 : delay },
          });
          return (
            <div className={`relative flex min-h-[max(100svh,700px)] flex-col justify-between gap-12 px-5 pt-5 text-white antialiased sm:px-10 sm:pt-7 lg:px-14 ${className}`}>
              <motion.header {...enter(0.7)} className="relative z-20 flex items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
                <a href="#" className={`flex min-w-0 items-center gap-3 text-lg font-semibold tracking-[-0.02em] ${FOCUS}`}>
                  <LogoBox className="h-9">{mark}</LogoBox>
                  <span className="truncate">{wordmark}</span>
                </a>
                <nav className="hidden items-center gap-9 text-sm font-medium md:flex">
                  {links.map((link) => (
                    <a key={link.label} href={link.href} className={`py-2 text-white/80 underline-offset-8 transition-colors hover:text-white hover:underline ${FOCUS}`}>
                      {link.label}
                    </a>
                  ))}
                </nav>
                <a href={applyLink.href} className={`group hidden items-center gap-4 justify-self-end rounded-md bg-white py-1 pl-4 pr-1 text-sm font-semibold text-black transition-colors hover:bg-neutral-200 md:flex ${FOCUS}`}>
                  {applyLink.label}
                  <span className="grid size-8 place-items-center rounded bg-black text-white">
                    <Arrow className="transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none" />
                  </span>
                </a>
                <button type="button" aria-expanded={menu} onClick={() => setMenu(!menu)} className={`shrink-0 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-black md:hidden ${FOCUS}`}>
                  {menu ? "Close" : "Menu"}
                </button>
              </motion.header>

              {menu && (
                <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 z-10 flex flex-col justify-center bg-black px-6 md:hidden">
                  {[...links, applyLink].map((link) => (
                    <a key={link.label} href={link.href} onClick={() => setMenu(false)} style={{ fontFamily: DISPLAY }} className="flex items-center justify-between border-b border-white/15 py-5 text-4xl">
                      {link.label}
                      <Arrow className="text-white/50" />
                    </a>
                  ))}
                </motion.nav>
              )}

              <div>
                <div className="flex flex-col gap-7 pb-10 lg:grid lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:gap-16 lg:pb-14">
                  <h1 aria-label={title} style={{ fontFamily: DISPLAY, fontOpticalSizing: "auto" }} className="text-[min(21vw,14svh)] font-normal leading-[0.96] tracking-[-0.01em] lg:text-[min(10.5vw,21svh)]">
                    {lines.map((text, i) => (
                      // Extra padding keeps descenders from being clipped by the mask.
                      <span key={i} aria-hidden="true" className="-mb-[0.14em] block overflow-hidden pb-[0.14em] pt-[0.04em]">
                        <motion.span
                          className="block origin-bottom-left"
                          initial={{ y: "125%", rotate: 4 }}
                          animate={open ? { y: "0%", rotate: 0 } : { y: "125%", rotate: 4 }}
                          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 22, delay: 0.35 + i * 0.12 }}
                        >
                          {text}
                        </motion.span>
                      </span>
                    ))}
                  </h1>

                  <motion.div {...enter(0.9)} className="flex max-w-md flex-col gap-6 lg:pb-2">
                    <p className="text-pretty text-base leading-[1.65] text-white/80 sm:text-[17px]">{description}</p>
                    <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold">
                      <a href={applyLink.href} className={`group flex items-center gap-6 rounded-md bg-white py-1.5 pl-5 pr-1.5 text-black transition-colors hover:bg-neutral-200 ${FOCUS}`}>
                        {applyLink.label}
                        <span className="grid size-10 place-items-center rounded bg-black text-white">
                          <Arrow className="transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none" />
                        </span>
                      </a>
                      <a href={exploreLink.href} className={`border-b border-white/40 py-1 transition-colors hover:border-white ${FOCUS}`}>
                        {exploreLink.label}
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          );
        }}
      </LogoIntro>
    </div>
  );
}

export default ExpandingHero;
