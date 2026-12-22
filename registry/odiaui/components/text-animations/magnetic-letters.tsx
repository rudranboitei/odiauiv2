"use client";

import { useEffect, useRef } from "react";
import { Chars, type BaseProps } from "./chars";

export interface MagneticLettersProps extends BaseProps {
  radius?: number;
  intensity?: number;
}

export function MagneticLetters({
  text,
  className,
  radius = 120,
  intensity = 0.45,
}: MagneticLettersProps) {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-c]"), (node) => ({
      node,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
    }));
    let raf = 0;
    let pointer: { x: number; y: number } | null = null;

    const tick = () => {
      const base = el.getBoundingClientRect();
      let moving = false;
      for (const l of items) {
        let tx = 0;
        let ty = 0;
        if (pointer) {
          const n = l.node;
          const dx = pointer.x - (base.left + n.offsetLeft + n.offsetWidth / 2);
          const dy = pointer.y - (base.top + n.offsetTop + n.offsetHeight / 2);
          const f = Math.pow(Math.max(0, 1 - Math.hypot(dx, dy) / radius), 2) * intensity * 1.6;
          tx = dx * f;
          ty = dy * f;
        }
        l.vx = (l.vx + (tx - l.x) * 0.16) * 0.74;
        l.vy = (l.vy + (ty - l.y) * 0.16) * 0.74;
        l.x += l.vx;
        l.y += l.vy;
        if (Math.abs(l.vx) + Math.abs(l.vy) > 0.02) moving = true;
        l.node.style.transform = `translate(${l.x}px,${l.y}px) rotate(${l.x * 0.35}deg)`;
      }
      raf = moving ? requestAnimationFrame(tick) : 0;
    };

    const wake = () => {
      raf ||= requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      wake();
    };
    const leave = () => {
      pointer = null;
      wake();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", leave);
    window.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", leave);
      window.removeEventListener("pointercancel", leave);
    };
  }, [text, radius, intensity]);

  return (
    <span
      ref={root}
      className={className}
      style={{ display: "block", position: "relative", touchAction: "pan-y" }}
    >
      <Chars
        text={text}
        render={(c) => (
          <span data-c style={{ display: "inline-block" }}>
            {c}
          </span>
        )}
      />
    </span>
  );
}

export default MagneticLetters;
