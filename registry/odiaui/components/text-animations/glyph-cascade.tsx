"use client";

import { motion, useReducedMotion } from "motion/react";
import { Chars, graphemes, type BaseProps } from "./chars";

export interface GlyphCascadeProps extends BaseProps {
  stagger?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
  onAnimationComplete?: () => void;
}

export function GlyphCascade({
  text,
  className,
  stagger = 0.035,
  delay = 0,
  duration = 0.9,
  once = true,
  onAnimationComplete,
}: GlyphCascadeProps) {
  const reduce = useReducedMotion();
  const last = graphemes(text.replace(/ /g, "")).length - 1;

  return (
    <span className={className} style={{ display: "block", perspective: 600 }}>
      <Chars
        text={text}
        render={(c, i) => (
          <motion.span
            style={{ display: "inline-block", transformOrigin: "0% 100%" }}
            initial={{ opacity: 0, y: "0.9em", rotate: 14, rotateX: -70, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: "0em", rotate: 0, rotateX: 0, filter: "blur(0px)" }}
            viewport={{ once }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    type: "spring",
                    duration,
                    bounce: 0.35,
                    delay: delay + i * stagger,
                    filter: { duration: duration * 0.6, delay: delay + i * stagger },
                  }
            }
            onAnimationComplete={i === last ? onAnimationComplete : undefined}
          >
            {c}
          </motion.span>
        )}
      />
    </span>
  );
}

export default GlyphCascade;
