"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { srOnly, type BaseProps } from "./chars";

export interface LineCascadeProps extends BaseProps {
  duration?: number;
  stagger?: number;
  once?: boolean;
}

export function LineCascade({
  text,
  className,
  duration = 1,
  stagger = 0.12,
  once = true,
}: LineCascadeProps) {
  const probe = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<string[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = probe.current;
    if (!el) return;
    let alive = true;

    const measure = () => {
      if (!alive) return;
      const out: string[] = [];
      let top = -1;
      el.querySelectorAll<HTMLElement>("span").forEach((word) => {
        if (word.offsetTop !== top) {
          out.push(word.textContent!);
          top = word.offsetTop;
        } else {
          out[out.length - 1] += " " + word.textContent;
        }
      });
      setLines((prev) => (prev.join("\n") === out.join("\n") ? prev : out));
    };

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    document.fonts.ready.then(measure);
    return () => {
      alive = false;
      ro.disconnect();
    };
  }, [text]);

  return (
    <span className={className} style={{ display: "block", position: "relative" }}>
      <span style={srOnly}>{text}</span>
      <span ref={probe} aria-hidden="true" style={{ display: "block", visibility: "hidden" }}>
        {text.split(" ").map((word, i) => (
          <span key={i}>{word} </span>
        ))}
      </span>
      <motion.span
        aria-hidden="true"
        style={{ position: "absolute", inset: 0 }}
        initial="hide"
        whileInView="show"
        viewport={{ once }}
      >
        {lines.map((line, i) => (
          <span
            key={i}
            style={{
              display: "block",
              overflow: "hidden",
              whiteSpace: "nowrap",
              paddingBottom: "0.12em",
              marginBottom: "-0.12em",
            }}
          >
            <motion.span
              style={{ display: "block", transformOrigin: "0 0" }}
              variants={{ hide: { y: "115%", rotate: 5 }, show: { y: "0%", rotate: 0 } }}
              transition={
                reduce ? { duration: 0 } : { duration, delay: i * stagger, ease: [0.16, 1, 0.3, 1] }
              }
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export default LineCascade;
