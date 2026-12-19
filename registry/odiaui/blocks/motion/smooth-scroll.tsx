"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Lenis smooth scrolling for the whole page. Falls back to native scroll when the visitor prefers reduced motion. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <ReactLenis
      root
      options={{
        lerp: reduce ? 1 : 0.09,
        smoothWheel: !reduce,
        wheelMultiplier: 1,
        anchors: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
