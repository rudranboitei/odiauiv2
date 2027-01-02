"use client";

import * as React from "react";
import { motion, useAnimationFrame, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import { cn } from "@/lib/utils";

export type BeforeAfterSliderProps = {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
};

const clamp = (v: number, min = 0, max = 1) => Math.min(Math.max(v, min), max);

export function BeforeAfterSlider({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  className,
}: BeforeAfterSliderProps) {
  const box = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const layers = React.useRef<HTMLCanvasElement[]>([]);
  const amp = React.useRef(0);
  const drawn = React.useRef(-1);
  const dragging = React.useRef(false);
  const reduce = useReducedMotion();

  // Starts off centre so the first glide shows the effect
  const pos = useSpring(0.85, { stiffness: 240, damping: 30 });
  const velocity = useVelocity(pos);
  const left = useTransform(pos, (v) => `${v * 100}%`);

  React.useEffect(() => {
    if (reduce) pos.jump(0.5);
    else pos.set(0.5);
  }, [pos, reduce]);

  React.useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const images = [before, after].map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    layers.current = images.map(() => document.createElement("canvas"));

    // Crop each photo like object-fit: cover
    const resize = () => {
      const k = Math.min(window.devicePixelRatio, 2);
      cv.width = el.clientWidth * k;
      cv.height = el.clientHeight * k;
      images.forEach((img, i) => {
        const layer = layers.current[i];
        layer.width = cv.width;
        layer.height = cv.height;
        if (!img.complete || !img.naturalWidth) return;
        const s = Math.max(cv.width / img.naturalWidth, cv.height / img.naturalHeight);
        const w = img.naturalWidth * s;
        const h = img.naturalHeight * s;
        layer.getContext("2d")?.drawImage(img, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
      });
      drawn.current = -1;
    };

    images.forEach((img) => (img.onload = resize));
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => {
      observer.disconnect();
      images.forEach((img) => (img.onload = null));
    };
  }, [before, after]);

  useAnimationFrame((time, delta) => {
    const el = box.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    const [a, b] = layers.current;
    if (!el || !cv || !ctx || !a?.width || !el.clientWidth) return;

    const p = clamp(pos.get());
    const want = reduce ? 0 : clamp(Math.abs(velocity.get()) * 0.8);
    const rate = want > amp.current ? 14 : 4;
    amp.current += (want - amp.current) * (1 - Math.exp((-delta / 1000) * rate));
    const power = amp.current < 0.005 ? 0 : amp.current;
    if (!power && drawn.current === p) return;
    drawn.current = power ? -1 : p;

    const W = cv.width;
    const H = cv.height;
    const row = 3;
    const t = time / 1000;
    const line = (2 * W) / el.clientWidth;
    ctx.drawImage(b, 0, 0);

    for (let y = 0; y < H; y += row) {
      const v = y / H;
      const wave = Math.sin(v * 22 + t * 7) * 0.6 + Math.sin(v * 47 - t * 10) * 0.25 + Math.sin(v * 9 + t * 3) * 0.4;
      // Stay straight behind the handle so it never leaves the line
      const calm = clamp((Math.abs(v - 0.5) - 0.04) / 0.16);
      const edge = clamp(p * W + wave * W * 0.014 * power * calm, 0, W);
      if (edge >= 1) ctx.drawImage(a, 0, y, edge, row, 0, y, edge, row);
      // Liquid bend: three nested bands, strongest next to the divider
      if (power) {
        for (let n = 3; n > 0; n--) {
          const half = W * 0.045 * n;
          const x = Math.max(0, edge - half);
          const w = Math.min(W - x, half * 2);
          if (w >= 1) ctx.drawImage(cv, x, y, w, row, x + wave * W * 0.012 * power, y, w, row);
        }
      }
      ctx.fillStyle = "#fff";
      ctx.fillRect(edge - line / 2, y, line, row);
    }
  });

  const set = (v: number) => {
    const next = clamp(v);
    if (reduce) pos.jump(next);
    else pos.set(next);
  };
  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    set((e.clientX - r.left) / r.width);
  };

  return (
    <div
      ref={box}
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag(e);
      }}
      onPointerMove={(e) => dragging.current && drag(e)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      className={cn("relative aspect-4/5 w-full max-w-md cursor-ew-resize touch-pan-y select-none overflow-hidden bg-neutral-900", className)}
    >
      <canvas ref={canvas} role="img" aria-label={`${beforeLabel} and ${afterLabel} comparison`} className="size-full" />
      <span className="pointer-events-none absolute bottom-3 left-3 bg-black/60 px-2.5 py-1 text-xs font-medium text-white">{beforeLabel}</span>
      <span className="pointer-events-none absolute right-3 bottom-3 bg-black/60 px-2.5 py-1 text-xs font-medium text-white">{afterLabel}</span>
      <input
        type="range"
        min={0}
        max={100}
        defaultValue={50}
        aria-label="Divider position"
        onChange={(e) => set(Number(e.target.value) / 100)}
        className="peer sr-only"
      />
      <motion.div
        style={{ left }}
        className="pointer-events-none absolute top-1/2 grid h-12 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center bg-white text-neutral-950 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-white"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="square" aria-hidden="true">
          <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
        </svg>
      </motion.div>
    </div>
  );
}

export default BeforeAfterSlider;
