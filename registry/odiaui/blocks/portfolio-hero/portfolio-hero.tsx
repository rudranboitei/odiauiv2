"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CurvedCarousel, type CurvedSlide } from "@/components/ui/curved-carousel";

export type PortfolioHeroProps = {
  name?: string;
  title?: ReactNode;
  description?: ReactNode;
  /** Project screenshots. */
  projects?: CurvedSlide[];
  primaryAction?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
  className?: string;
};

export function PortfolioHero({
  name = "Your Name",
  title = "I design and build for the web",
  description = "A few of the projects I have shipped. Swipe through, or open one to see more.",
  projects,
  primaryAction = { label: "View work", href: "#work" },
  secondaryAction = { label: "Contact me", href: "#contact" },
  className,
}: PortfolioHeroProps) {
  return (
    <section
      className={cn("flex min-h-svh w-full flex-col items-center justify-center bg-white py-16 text-center text-neutral-950 dark:bg-black dark:text-white", className)}
    >
      <p className="px-5 text-sm font-medium opacity-60">{name}</p>
      <h1 className="mt-3 max-w-3xl px-5 text-[clamp(2rem,8vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-balance">{title}</h1>
      <p className="mt-4 max-w-md px-5 opacity-70 text-pretty">{description}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3 px-5">
        <a href={primaryAction.href} className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white dark:bg-white dark:text-black">
          {primaryAction.label}
        </a>
        <a href={secondaryAction.href} className="rounded-full border border-current/20 px-5 py-2.5 text-sm font-medium">
          {secondaryAction.label}
        </a>
      </div>
      <CurvedCarousel slides={projects} nextLabel={null} className="mt-12" />
    </section>
  );
}

export default PortfolioHero;
