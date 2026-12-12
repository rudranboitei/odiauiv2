"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

type BeforeAfterSliderProps = {
  before: React.ReactNode;
  after: React.ReactNode;
  /** Starting position, 0-100. */
  defaultPosition?: number;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
};

function BeforeAfterSlider({ before, after, defaultPosition = 50, beforeLabel = "Before", afterLabel = "After", className }: BeforeAfterSliderProps) {
  const [pos, setPos] = React.useState(defaultPosition);
  const ref = React.useRef<HTMLDivElement>(null);
  const dragging = React.useRef(false);

  const fromPointer = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      data-slot="before-after-slider"
      onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e.clientX); }}
      onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      className={cn("relative isolate aspect-[16/10] w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-2xl border select-none", className)}
    >
      <div className="absolute inset-0">{after}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>{before}</div>
      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur">{beforeLabel}</span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/60 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur">{afterLabel}</span>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white shadow-[0_0_0_1px_rgba(0,0,0,.15)]" style={{ left: `${pos}%` }}>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparison position"
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          onKeyDown={(e) => {
            const step = e.shiftKey ? 10 : 2;
            if (e.key === "ArrowLeft") { e.preventDefault(); setPos((p) => Math.max(0, p - step)); }
            if (e.key === "ArrowRight") { e.preventDefault(); setPos((p) => Math.min(100, p + step)); }
            if (e.key === "Home") { e.preventDefault(); setPos(0); }
            if (e.key === "End") { e.preventDefault(); setPos(100); }
          }}
          className="pointer-events-auto absolute top-1/2 left-0 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-white text-black shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg>
        </div>
      </div>
    </div>
  );
}
export { BeforeAfterSlider };
