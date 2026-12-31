"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";

const DESIGN_W = 1280;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Scales wide full-bleed blocks/templates cleanly inside the compact catalog stage without mount flicker. */
export function ScaledStagePreview({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useIsomorphicLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const update = (width: number) => {
      if (width > 0) setScale(width / DESIGN_W);
    };
    const observer = new ResizeObserver(([entry]) => update(entry.contentRect.width));
    observer.observe(el);
    update(el.getBoundingClientRect().width);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Prevent keyboard focus from falling into clipped miniature preview elements.
    const node = inner.current as (HTMLDivElement & { inert?: boolean }) | null;
    if (node) node.inert = true;
  }, []);

  return (
    <div
      ref={wrap}
      data-scaled-stage=""
      className="relative h-[240px] w-full overflow-hidden bg-white text-neutral-950 select-none sm:h-[460px] [[data-catalog-card]_&]:h-full [[data-catalog-card]_&]:min-h-0 [[data-studio-stage]_&]:h-full [[data-studio-stage]_&]:min-h-[420px]"
    >
      <MotionConfig reducedMotion="always">
        <div
          ref={inner}
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-0 origin-top ${
            scale === null ? "opacity-0" : "opacity-100"
          }`}
          style={{
            width: DESIGN_W,
            marginLeft: -DESIGN_W / 2,
            transform: `scale(${scale ?? 0.28})`,
          }}
        >
          {children}
        </div>
      </MotionConfig>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end bg-gradient-to-t from-black/15 via-transparent to-transparent px-3 py-2 [[data-catalog-card]_&]:hidden">
        <span className="rounded border border-black/15 bg-white/90 px-2 py-0.5 font-mono text-[10px] text-neutral-700 backdrop-blur-sm">
          <span className="sm:hidden">scaled preview · tap preview above</span>
          <span className="hidden sm:inline">desktop {DESIGN_W}px · {Math.round((scale ?? 0.28) * 100)}%</span>
        </span>
      </div>
    </div>
  );
}
