"use client";

import { useRef } from "react";
import { useAnimationFrame, useInView, useReducedMotion } from "motion/react";
import { srOnly, type BaseProps } from "./chars";

export interface KineticTypeProps extends BaseProps {
  speed?: number;
  intensity?: number;
  direction?: "left" | "right";
}

export function KineticType({
  text,
  className,
  speed = 70,
  intensity = 1,
  direction = "left",
}: KineticTypeProps) {
  const root = useRef<HTMLSpanElement>(null);
  const seen = useInView(root);
  const reduce = useReducedMotion();
  const m = useRef({ x: 0, v: 0, lean: 0, last: null as number | null });

  useAnimationFrame((_, delta) => {
    if (!seen || reduce || !root.current) return;
    const s = m.current;
    const dt = Math.min(delta, 50) / 1000;
    s.v *= Math.pow(0.04, dt);
    s.x += (direction === "left" ? -speed : speed) * dt + s.v * dt;
    s.lean += (Math.max(-22, Math.min(22, -s.v / 40)) * intensity - s.lean) * 0.12;
    root.current.querySelectorAll<HTMLElement>("[data-row]").forEach((row, r) => {
      const w = (row.firstElementChild as HTMLElement).offsetWidth || 1;
      const x = r % 2 ? -s.x : s.x;
      row.style.transform = `translateX(${(((x % w) + w) % w) - w}px) skewX(${r % 2 ? -s.lean : s.lean}deg)`;
    });
  });

  const release = () => {
    m.current.last = null;
  };

  return (
    <span
      ref={root}
      className={className}
      style={{
        display: "block",
        overflow: "hidden",
        touchAction: "pan-y",
        cursor: "grab",
        userSelect: "none",
      }}
      onPointerDown={(e) => {
        m.current.last = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const s = m.current;
        if (s.last === null) return;
        const dx = e.clientX - s.last;
        s.x += dx;
        s.v = dx * 40;
        s.last = e.clientX;
      }}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <span style={srOnly}>{text}</span>
      {[0, 1, 2].map((r) => (
        <span
          key={r}
          data-row
          aria-hidden="true"
          style={{
            display: "flex",
            width: "max-content",
            whiteSpace: "nowrap",
            opacity: r === 1 ? 1 : 0.28,
          }}
        >
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} style={{ paddingRight: "0.4em" }}>
              {text}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export default KineticType;
