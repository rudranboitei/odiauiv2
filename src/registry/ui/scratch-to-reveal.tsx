"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

type ScratchToRevealProps = {
  children: React.ReactNode;
  /** Percent of the surface (0-100) that must be cleared to reveal everything. */
  revealAt?: number;
  brushSize?: number;
  /** Text printed on the scratch surface. */
  hint?: string;
  onReveal?: () => void;
  className?: string;
};

function ScratchToReveal({ children, revealAt = 55, brushSize = 26, hint = "Scratch here", onReveal, className }: ScratchToRevealProps) {
  const wrap = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const drawing = React.useRef(false);
  const last = React.useRef<{ x: number; y: number } | null>(null);
  const strokes = React.useRef(0);
  const [revealed, setRevealed] = React.useState(false);

  const paint = React.useCallback(() => {
    const c = canvas.current, w = wrap.current;
    if (!c || !w) return;
    const { width, height } = w.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    c.width = width * dpr; c.height = height * dpr;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    const g = ctx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, "#d4d4d8"); g.addColorStop(0.5, "#a1a1aa"); g.addColorStop(1, "#d4d4d8");
    ctx.fillStyle = g; ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "rgba(0,0,0,0.08)";
    for (let i = 0; i < 260; i++) ctx.fillRect(Math.random() * width, Math.random() * height, 2, 2);
    ctx.fillStyle = "#52525b"; ctx.font = "600 14px ui-sans-serif, system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(hint.toUpperCase(), width / 2, height / 2);
  }, [hint]);

  React.useEffect(() => {
    paint();
    const ro = new ResizeObserver(() => { if (!revealed) paint(); });
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [paint, revealed]);

  const cleared = () => {
    const c = canvas.current; const ctx = c?.getContext("2d");
    if (!c || !ctx) return 0;
    const { data } = ctx.getImageData(0, 0, c.width, c.height);
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 64) { total++; if (data[i] === 0) clear++; }
    return (clear / total) * 100;
  };

  const finish = () => {
    if (revealed) return;
    setRevealed(true);
    onReveal?.();
  };

  const scratch = (e: React.PointerEvent) => {
    const c = canvas.current; const ctx = c?.getContext("2d");
    if (!c || !ctx || !drawing.current) return;
    const r = c.getBoundingClientRect();
    const p = { x: e.clientX - r.left, y: e.clientY - r.top };
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = brushSize; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    const from = last.current ?? p;
    ctx.moveTo(from.x, from.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    ctx.restore();
    last.current = p;
    if (++strokes.current % 12 === 0 && cleared() >= revealAt) finish();
  };

  return (
    <div ref={wrap} data-slot="scratch-to-reveal" data-revealed={revealed} className={cn("relative isolate overflow-hidden rounded-2xl border", className)}>
      <div className="flex size-full items-center justify-center">{children}</div>
      <canvas
        ref={canvas}
        aria-hidden
        onPointerDown={(e) => { drawing.current = true; last.current = null; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }}
        onPointerMove={scratch}
        onPointerUp={() => { drawing.current = false; last.current = null; if (cleared() >= revealAt) finish(); }}
        className={cn("absolute inset-0 size-full cursor-[crosshair] touch-none transition-opacity duration-500", revealed && "pointer-events-none opacity-0")}
      />
      {!revealed && (
        <button type="button" onClick={finish} className="sr-only focus:not-sr-only focus:absolute focus:right-2 focus:bottom-2 focus:rounded-full focus:bg-primary focus:px-3 focus:py-1 focus:text-xs focus:text-primary-foreground">
          Reveal
        </button>
      )}
    </div>
  );
}
export { ScratchToReveal };
