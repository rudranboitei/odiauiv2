"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const DESIGN_W = 1280;

/** Scales wide full-bleed blocks/templates cleanly inside the compact catalog stage. */
export function ScaledStagePreview({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);

  useEffect(() => {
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
      className="relative h-[240px] w-full overflow-hidden rounded-xl border border-line bg-white text-neutral-950 select-none sm:h-[460px]"
    >
      <div
        ref={inner}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 origin-top"
        style={{ width: DESIGN_W, marginLeft: -DESIGN_W / 2, transform: `scale(${scale})` }}
      >
        {children}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end bg-gradient-to-t from-black/15 via-transparent to-transparent px-3 py-2">
        <span className="rounded border border-black/15 bg-white/90 px-2 py-0.5 font-mono text-[10px] text-neutral-700 backdrop-blur-sm">
          <span className="sm:hidden">scaled preview · tap preview above</span>
          <span className="hidden sm:inline">desktop {DESIGN_W}px · {Math.round(scale * 100)}%</span>
        </span>
      </div>
    </div>
  );
}
