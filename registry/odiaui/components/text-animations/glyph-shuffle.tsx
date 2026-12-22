"use client";

import { useEffect, useRef } from "react";
import { Chars, type BaseProps } from "./chars";

export interface GlyphShuffleProps extends BaseProps {
  duration?: number;
  stagger?: number;
  charset?: string;
  onAnimationComplete?: () => void;
}

export function GlyphShuffle({
  text,
  className,
  duration = 0.6,
  stagger = 0.05,
  charset = "ABCDEFGHJKLMNPRSTUVXYZ0123456789#%&*+=<>/",
  onAnimationComplete,
}: GlyphShuffleProps) {
  const root = useRef<HTMLSpanElement>(null);
  const done = useRef(onAnimationComplete);
  done.current = onAnimationComplete;

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const real = Array.from(el.querySelectorAll<HTMLElement>("[data-real]"));
    const pool = charset || "ABCDEFGHJKLMNPRSTUVXYZ0123456789#%&*+=<>/";
    let raf = 0;
    let start = 0;
    let lastSwap = 0;

    const set = (r: HTMLElement, g: string) => {
      (r.nextSibling as HTMLElement).textContent = g;
      r.style.opacity = g ? "0" : "1";
    };

    const tick = (t: number) => {
      start ||= t;
      const s = (t - start) / 1000;
      const swap = t - lastSwap > 45;
      if (swap) lastSwap = t;
      let pending = 0;
      real.forEach((r, i) => {
        if (s >= duration + i * stagger) return set(r, "");
        pending++;
        if (swap) set(r, pool[(Math.random() * pool.length) | 0]);
      });
      if (pending) raf = requestAnimationFrame(tick);
      else done.current?.();
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      real.forEach((r) => set(r, ""));
    };
  }, [text, duration, stagger, charset]);

  return (
    <span ref={root} className={className} style={{ display: "block" }}>
      <Chars
        text={text}
        render={(c) => (
          <span style={{ position: "relative", display: "inline-block" }}>
            <span data-real>{c}</span>
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                transform: "translateX(-50%)",
                opacity: 0.55,
                userSelect: "none",
              }}
            />
          </span>
        )}
      />
    </span>
  );
}

export default GlyphShuffle;
