"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Chars, type BaseProps } from "./chars";

export interface DepthRevealProps extends BaseProps {
  duration?: number;
  stagger?: number;
  intensity?: number;
  once?: boolean;
}

export function DepthReveal({
  text,
  className,
  duration = 1.3,
  stagger = 0.04,
  intensity = 1,
  once = true,
}: DepthRevealProps) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 120, damping: 14 });
  const rotateY = useSpring(ry, { stiffness: 120, damping: 14 });

  // a resting angle keeps the depth visible without a pointer (and on touch screens)
  const tilt = (x: number, y: number) => {
    const k = reduce ? 0 : intensity;
    ry.set((x * 28 - 9) * k);
    rx.set((5 - y * 28) * k);
  };

  useEffect(() => {
    const k = reduce ? 0 : intensity;
    ry.set(-9 * k);
    rx.set(5 * k);
  }, [reduce, intensity, rx, ry]);

  return (
    <motion.span
      className={className}
      style={{ display: "block", perspective: 700 }}
      initial="hide"
      whileInView="show"
      viewport={{ once }}
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        tilt((e.clientX - b.left) / b.width - 0.5, (e.clientY - b.top) / b.height - 0.5);
      }}
      onPointerLeave={() => tilt(0, 0)}
    >
      <motion.span
        style={{
          display: "block",
          position: "relative",
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
        }}
      >
        {[5, 4, 3, 2, 1].map((n) => (
          <motion.span
            key={n}
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              z: -n * 7,
              scale: (700 + n * 7) / 700,
              userSelect: "none",
              pointerEvents: "none",
            }}
            variants={{ hide: { opacity: 0 }, show: { opacity: 0.2 - n * 0.03 } }}
            transition={{ delay: reduce ? 0 : duration * 0.8 }}
          >
            <Chars
              text={text}
              render={(c) => <span style={{ display: "inline-block" }}>{c}</span>}
            />
          </motion.span>
        ))}
        <span style={{ display: "block" }}>
          <Chars
            text={text}
            render={(c, i) => (
              <motion.span
                style={{ display: "inline-block", transformPerspective: 700 }}
                variants={{
                  hide: { z: -900 * intensity, rotateY: -50, opacity: 0, filter: "blur(10px)" },
                  show: { z: 0, rotateY: 0, opacity: 1, filter: "blur(0px)" },
                }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { duration, delay: i * stagger, ease: [0.16, 1, 0.3, 1] }
                }
              >
                {c}
              </motion.span>
            )}
          />
        </span>
      </motion.span>
    </motion.span>
  );
}

export default DepthReveal;
