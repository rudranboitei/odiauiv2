"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";

type Effect = "fullscreen" | "burst" | "cannons" | "rain";

type ConfettiOptions = {
  count?: number;
  spread?: number;
  gravity?: number;
  colors?: string[];
};

export type ConfettiButtonProps = React.ComponentProps<typeof Button> & {
  /** fullscreen: cannons + rain · burst: from cursor · cannons: both corners · rain: from top */
  effect?: Effect;
  confetti?: ConfettiOptions;
};

const COLORS = ["#3b82f6", "#f59e0b", "#ef4444", "#10b981", "#a855f7", "#ec4899"];

type Kind = "burst" | "rain" | "left" | "right";

type Particle = {
  x: number; y: number; vx: number; vy: number;
  size: number; color: string; rot: number; vr: number;
  rect: boolean; life: number; decay: number; delay: number; sway: boolean;
};

function fire(
  effect: Effect,
  origin: { x: number; y: number },
  o: Required<ConfettiOptions>
) {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const dpr = window.devicePixelRatio || 1;

  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.cssText =
    "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas.remove();
  ctx.scale(dpr, dpr);

  const pickKind = (i: number): Kind => {
    if (effect === "burst") return "burst";
    if (effect === "rain") return "rain";
    if (effect === "cannons") return i % 2 ? "left" : "right";
    return (["rain", "left", "right"] as const)[i % 3];
  };

  const ps: Particle[] = Array.from({ length: o.count }, (_, i) => {
    const kind = pickKind(i);
    const p: Particle = {
      x: 0, y: 0, vx: 0, vy: 0,
      size: Math.random() * 6 + 5,
      color: o.colors[Math.floor(Math.random() * o.colors.length)],
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.35,
      rect: Math.random() > 0.45,
      life: 1,
      decay: 0.006,
      delay: 0,
      sway: false,
    };

    if (kind === "burst") {
      const a = Math.random() * Math.PI * 2;
      const s = (Math.random() * 0.7 + 0.3) * 12 * o.spread;
      p.x = origin.x;
      p.y = origin.y;
      p.vx = Math.cos(a) * s;
      p.vy = Math.sin(a) * s - 4;
      p.decay = 0.009;
    } else if (kind === "rain") {
      p.x = Math.random() * W;
      p.y = -20;
      p.vx = (Math.random() - 0.5) * 2;
      p.vy = Math.random() * 3 + 2;
      p.delay = Math.random() * 60;
      p.decay = 0.004;
      p.sway = true;
    } else {
      const dir = kind === "left" ? 1 : -1;
      const a = ((Math.random() * 30 + 50) * Math.PI) / 180;
      const s = (Math.random() * 0.4 + 0.6) * Math.min(30, H / 20) * o.spread;
      p.x = kind === "left" ? -10 : W + 10;
      p.y = H * 0.9;
      p.vx = Math.cos(a) * s * dir;
      p.vy = -Math.sin(a) * s;
      p.delay = Math.random() * 14;
    }
    return p;
  });

  const tick = () => {
    ctx.clearRect(0, 0, W, H);
    let alive = false;

    for (const p of ps) {
      if (p.delay > 0) {
        p.delay--;
        alive = true;
        continue;
      }
      p.vx *= 0.978;
      p.vy = p.vy * 0.978 + o.gravity * 0.85;
      if (p.sway) p.vx += Math.sin(p.rot) * 0.06;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > H + 30) continue;
      alive = true;

      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life * 2);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.rect) ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (alive) requestAnimationFrame(tick);
    else canvas.remove();
  };
  tick();
}

export function ConfettiButton({
  effect = "fullscreen",
  confetti,
  onClick,
  children,
  ...props
}: ConfettiButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const r = e.currentTarget.getBoundingClientRect();
    // e.detail === 0 means keyboard activation: use the button center
    const origin =
      e.detail === 0
        ? { x: r.left + r.width / 2, y: r.top + r.height / 2 }
        : { x: e.clientX, y: e.clientY };

    fire(effect, origin, {
      count: effect === "burst" ? 80 : 220,
      spread: 1,
      gravity: 0.35,
      colors: COLORS,
      ...confetti,
    });
  };

  return (
    <Button onClick={handleClick} {...props}>
      {children}
    </Button>
  );
}

export default ConfettiButton;
