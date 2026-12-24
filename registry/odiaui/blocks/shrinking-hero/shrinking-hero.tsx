"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { getAsset } from "@/lib/assets";
import { cn } from "@/lib/utils";

export type ShrinkingHeroImage = { src: string; alt: string; caption?: string };

export type ShrinkingHeroProps = {
  title?: ReactNode;
  accent?: ReactNode;
  videoSrc?: string;
  /** Shown while the video loads and for reduced motion. */
  poster?: string;
  action?: { label: string; href: string };
  sectionTitle?: ReactNode;
  /** Photos in the section below the hero. */
  images?: ShrinkingHeroImage[];
  /** Drive the effect yourself (0 to 1) instead of page scroll, e.g. in previews. */
  progress?: MotionValue<number>;
  className?: string;
};

const VIDEO = getAsset("blocks/shrinking-hero/videos/hero.mp4");
const POSTER = getAsset("blocks/shrinking-hero/images/poster.jpg");

const IMAGES: ShrinkingHeroImage[] = [
  { src: getAsset("blocks/shrinking-hero/images/plan.jpg"), alt: "A minimal workspace", caption: "Plan" },
  { src: getAsset("blocks/shrinking-hero/images/design.jpg"), alt: "Desk seen from above", caption: "Design" },
  {
    src: getAsset("blocks/shrinking-hero/images/ship.jpg"),
    alt: "A developer leading a planning session",
    caption: "Ship",
  },
];

export function ShrinkingHero({
  title = "You bring the idea.",
  accent = "I build it.",
  videoSrc = VIDEO,
  poster = POSTER,
  action = { label: "Get started", href: "#work" },
  sectionTitle = "From first sketch to live site",
  images = IMAGES,
  progress,
  className,
}: ShrinkingHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const clipPath = useTransform(progress ?? scrollYProgress, (p) => {
    const t = reduced ? 0 : Math.min(p / 0.6, 1);
    return `inset(0px ${t * 2}% ${t * 12}px ${t * 2}% round 0px 0px ${t * 28}px ${t * 28}px)`;
  });

  useEffect(() => {
    if (reduced) video.current?.pause();
    else video.current?.play().catch(() => {});
  }, [reduced, videoSrc]);

  return (
    <div className={cn("bg-[#f7f5f0] text-neutral-950 dark:bg-neutral-950 dark:text-white", className)}>
      <div ref={ref} className="relative h-svh min-h-[600px]">
        <motion.section style={{ clipPath }} className="absolute inset-0 overflow-hidden bg-neutral-800 text-white">
          <video ref={video} src={videoSrc} poster={poster} muted loop playsInline autoPlay preload="metadata" aria-hidden="true" className="size-full object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-black/45 px-6 text-center">
            <h1 className="font-serif text-4xl leading-tight text-balance sm:text-6xl">
              {title}
              <br />
              <em>{accent}</em>
            </h1>
            <a href={action.href} className="rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black">
              {action.label}
            </a>
          </div>
        </motion.section>
      </div>
      <section id="work" className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <h2 className="mx-auto max-w-lg text-center font-serif text-3xl text-balance sm:text-4xl">{sectionTitle}</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {images.map((image) => (
            <li key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" className="aspect-[4/5] w-full object-cover sm:rounded-2xl" />
              {image.caption && <p className="mt-3 text-sm font-medium">{image.caption}</p>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default ShrinkingHero;
