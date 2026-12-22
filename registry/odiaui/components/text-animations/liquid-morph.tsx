"use client";

import { useEffect, useId, useRef } from "react";
import { srOnly } from "./chars";

export interface LiquidMorphProps {
  words: string[];
  duration?: number;
  hold?: number;
  intensity?: number;
  className?: string;
}

export function LiquidMorph({
  words,
  duration = 1.6,
  hold = 1,
  intensity = 1,
  className,
}: LiquidMorphProps) {
  const id = "goo" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const a = useRef<HTMLSpanElement>(null);
  const b = useRef<HTMLSpanElement>(null);
  const box = useRef<HTMLSpanElement>(null);
  const disp = useRef<SVGFEDisplacementMapElement>(null);
  const key = words.join("|");

  useEffect(() => {
    const A = a.current;
    const B = b.current;
    const boxEl = box.current;
    const dispEl = disp.current;
    if (!A || !B || !boxEl || !dispEl) return;
    const list = key.split("|");
    A.textContent = list[0];
    B.textContent = list[1 % list.length];
    A.style.cssText = "grid-area:1/1";
    B.style.cssText = "grid-area:1/1;opacity:0";
    boxEl.style.filter = "";
    dispEl.setAttribute("scale", "0");
    if (list.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let start = 0;
    let index = 0;
    let alive = true;

    const paint = (el: HTMLElement, v: number) => {
      el.style.filter = `blur(${Math.min(8 / Math.max(v, 0.01) - 8, 80) / 80}em)`;
      el.style.opacity = String(Math.pow(v, 0.4));
    };

    const tick = (t: number) => {
      if (!alive) return;
      start ||= t;
      let p = ((t - start) / 1000 - hold) / duration;
      if (p >= 1) {
        index = (index + 1) % list.length;
        start = t;
        A.textContent = list[index];
        B.textContent = list[(index + 1) % list.length];
        p = -1;
      }
      const m = p <= 0 ? 0 : p * p * (3 - 2 * p);
      paint(A, 1 - m);
      paint(B, m);
      boxEl.style.filter = m ? `url(#${id})` : "";
      dispEl.setAttribute("scale", String(Math.sin(m * Math.PI) * 18 * intensity));
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
    };
  }, [key, duration, hold, intensity, id]);

  return (
    <span className={className} style={{ display: "block" }}>
      <span style={srOnly}>{words.join(", ")}</span>
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter
          id={id}
          x="-20%"
          y="-50%"
          width="140%"
          height="200%"
          colorInterpolationFilters="sRGB"
        >
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 28 -11"
            result="goo"
          />
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.035" numOctaves="1" result="noise" />
          <feDisplacementMap
            ref={disp}
            in="goo"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <span
        ref={box}
        aria-hidden="true"
        style={{ display: "grid", whiteSpace: "nowrap", justifyContent: "center" }}
      >
        <span ref={a}>{words[0]}</span>
        <span ref={b} />
      </span>
    </span>
  );
}

export default LiquidMorph;
