"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Chars, type BaseProps } from "./chars";

export interface PerspectiveFlipProps extends BaseProps {
  duration?: number;
  stagger?: number;
  direction?: "up" | "down";
}

export function PerspectiveFlip({
  text,
  className,
  duration = 0.75,
  stagger = 0.035,
  direction = "up",
}: PerspectiveFlipProps) {
  const [turn, setTurn] = useState(0);
  const reduce = useReducedMotion();
  const d = direction === "up" ? 1 : -1;
  const face = {
    display: "inline-block",
    transformOrigin: "50% 50% -0.5em",
    transformPerspective: 600,
    backfaceVisibility: "hidden",
  } as const;
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  // ignore retriggers until the last letter has landed, so nothing snaps back mid-turn
  const flip = () => {
    if (reduce || timer.current) return;
    const total = duration + stagger * Array.from(text).length;
    timer.current = window.setTimeout(() => {
      timer.current = 0;
    }, total * 1000);
    setTurn((t) => t + 1);
  };

  return (
    <motion.span
      className={className}
      style={{ display: "block", cursor: "pointer" }}
      onViewportEnter={flip}
      onHoverStart={flip}
      onTap={flip}
    >
      <Chars
        text={text}
        render={(c, i) => {
          const t = {
            duration: reduce ? 0 : duration,
            delay: i * stagger,
            ease: [0.7, 0, 0.2, 1] as const,
          };
          return (
            <span style={{ position: "relative", display: "inline-block" }}>
              <motion.span
                key={"a" + turn}
                style={face}
                initial={{ rotateX: 0, opacity: 1 }}
                animate={turn ? { rotateX: 90 * d, opacity: 0 } : {}}
                transition={t}
              >
                {c}
              </motion.span>
              <motion.span
                key={"b" + turn}
                style={{ ...face, position: "absolute", left: 0, top: 0, userSelect: "none" }}
                initial={{ rotateX: -90 * d, opacity: 0 }}
                animate={turn ? { rotateX: 0, opacity: 1 } : {}}
                transition={t}
              >
                {c}
              </motion.span>
            </span>
          );
        }}
      />
    </motion.span>
  );
}

export default PerspectiveFlip;
