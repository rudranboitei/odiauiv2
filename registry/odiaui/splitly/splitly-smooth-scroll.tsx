"use client";

import { useEffect, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";

/** Turns smooth scrolling off for people who ask their OS for reduced motion. */
function ReducedMotionGate() {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  useEffect(() => {
    if (reduce) lenis?.destroy();
  }, [reduce, lenis]);
  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{ lerp: 0.09, wheelMultiplier: 0.9, smoothWheel: true }}
    >
      <ReducedMotionGate />
      {children}
    </ReactLenis>
  );
}
