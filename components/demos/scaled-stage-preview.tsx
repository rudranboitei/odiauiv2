"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const DESIGN_W = 1280;

/** Scales wide full-bleed blocks/templates cleanly inside the compact catalog stage. */
export function ScaledStagePreview({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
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

  return (
    <div
      ref={wrap}
      className="relative h-[420px] w-full overflow-hidden rounded-xl border border-line bg-white text-neutral-950 sm:h-[520px]"
    >
      <div
        className="absolute left-1/2 top-0 origin-top"
        style={{ width: DESIGN_W, marginLeft: -DESIGN_W / 2, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
