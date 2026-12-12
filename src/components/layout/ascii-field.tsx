"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Halftone / ASCII texture: a dotted field with a repeated word, masked so it fades out.
 * Drawn once to a canvas (no layout work, no animation).
 */
export function AsciiField({ word = "ODIAUI", className }: { word?: string; className?: string }) {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);
      const style = getComputedStyle(canvas);
      ctx.fillStyle = style.color;
      ctx.font = '9px ui-monospace, "Geist Mono", monospace';
      ctx.textBaseline = "top";
      const cw = 5.4, ch = 11;
      const cols = Math.ceil(width / cw), rows = Math.ceil(height / ch);
      const phrase = ` ${word} ON AWESOME ${word} `;
      const ramp = [" ", ".", ".", ":", "+"];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = c / cols, ny = r / rows;
          // blobby density field from a few overlapping waves
          const d = 0.5 + 0.25 * Math.sin(nx * 9 + ny * 3) + 0.25 * Math.cos(ny * 7 - nx * 4);
          const edge = Math.min(nx, 1 - nx, ny, 1 - ny) * 4;
          const v = d * Math.min(1, edge);
          if (v < 0.22) continue;
          const word_ = v > 0.86;
          const ch_ = word_ ? phrase[(c + r * 7) % phrase.length].trim() || "+" : ramp[Math.min(ramp.length - 1, Math.floor(v * 5))];
          if (ch_.trim()) {
            ctx.globalAlpha = word_ ? 0.16 : 0.18;
            ctx.fillText(ch_, c * cw, r * ch);
          }
        }
      }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [word]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 size-full text-foreground [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]", className)}
    />
  );
}
