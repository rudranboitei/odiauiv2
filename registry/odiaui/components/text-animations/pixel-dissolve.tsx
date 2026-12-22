"use client";

import { useEffect, useRef } from "react";
import { Chars, type BaseProps } from "./chars";

export interface PixelDissolveProps extends BaseProps {
  duration?: number;
  pixelSize?: number;
  intensity?: number;
  onAnimationComplete?: () => void;
}

const PAD = 60;

export function PixelDissolve({
  text,
  className,
  duration = 1.8,
  pixelSize = 3,
  intensity = 1,
  onAnimationComplete,
}: PixelDissolveProps) {
  const root = useRef<HTMLSpanElement>(null);
  const words = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const done = useRef(onAnimationComplete);
  done.current = onAnimationComplete;

  useEffect(() => {
    const el = root.current!;
    const label = words.current!;
    const cv = canvas.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let dead = false;
    label.style.opacity = "0";

    document.fonts.ready.then(() => {
      if (dead) return;
      const style = getComputedStyle(el);
      const dpr = Math.min(devicePixelRatio, 2);
      const w = el.offsetWidth + PAD * 2;
      const h = el.offsetHeight + PAD * 2;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = w + "px";
      cv.style.height = h + "px";
      const g = cv.getContext("2d", { willReadFrequently: true })!;
      g.scale(dpr, dpr);
      g.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      g.fillStyle = style.color;
      g.textBaseline = "middle";
      const base = el.getBoundingClientRect();
      label.querySelectorAll<HTMLElement>("[data-c]").forEach((s) => {
        const r = s.getBoundingClientRect();
        g.fillText(s.textContent!, r.left - base.left + PAD, r.top - base.top + r.height / 2 + PAD);
      });
      const data = g.getImageData(0, 0, cv.width, cv.height).data;
      const step = Math.max(2, Math.round(pixelSize * dpr));
      const bits: number[][] = [];
      for (let y = 0; y < cv.height; y += step) {
        for (let x = 0; x < cv.width; x += step) {
          if (data[(y * cv.width + x) * 4 + 3] > 110) {
            const ang = Math.random() * Math.PI * 2;
            const far = (20 + Math.random() * 80) * intensity;
            bits.push([
              x / dpr,
              y / dpr,
              Math.cos(ang) * far,
              Math.sin(ang) * far,
              (x / cv.width) * 0.35 + Math.random() * 0.1,
            ]);
          }
        }
      }
      let start = 0;
      const tick = (t: number) => {
        start ||= t;
        const p = Math.min((t - start) / 1000 / duration, 1);
        g.clearRect(0, 0, w, h);
        for (const [x, y, dx, dy, d] of bits) {
          const q = Math.min(Math.max((p - d) / 0.55, 0), 1);
          const k = Math.pow(1 - q, 4);
          g.globalAlpha = Math.min(q * 3, 1);
          g.fillRect(x + dx * k, y + dy * k, step / dpr, step / dpr);
        }
        if (p < 1) raf = requestAnimationFrame(tick);
        else {
          label.style.opacity = "1";
          g.clearRect(0, 0, w, h);
          done.current?.();
        }
      };
      raf = requestAnimationFrame(tick);
    });

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      label.style.opacity = "1";
      cv.width = 0;
    };
  }, [text, duration, pixelSize, intensity]);

  return (
    <span ref={root} className={className} style={{ display: "block", position: "relative" }}>
      <span ref={words}>
        <Chars
          text={text}
          render={(c) => (
            <span data-c>{c}</span>
          )}
        />
      </span>
      <canvas
        ref={canvas}
        aria-hidden="true"
        style={{ position: "absolute", left: -PAD, top: -PAD, pointerEvents: "none" }}
      />
    </span>
  );
}

export default PixelDissolve;
