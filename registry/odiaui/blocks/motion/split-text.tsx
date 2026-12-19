"use client";

import { motion, useReducedMotion } from "motion/react";
import { Fragment } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Headline that rises word by word out of a mask. The one deliberate entrance motion on the site:
 * use it on headings only. `trigger="load"` plays on mount, `"view"` once when scrolled into view.
 */
export function SplitText({
  children,
  as: Tag = "h2",
  className,
  trigger = "view",
  delay = 0,
}: {
  children: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  trigger?: "view" | "load";
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = children.split(" ");
  const when =
    trigger === "view"
      ? { whileInView: { y: "0%" }, viewport: { once: true, margin: "-12%" } }
      : { animate: { y: "0%" } };

  return (
    <Tag className={className} aria-label={children}>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span aria-hidden className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
            <motion.span
              className="inline-block"
              initial={reduce ? false : { y: "112%" }}
              {...when}
              transition={{ duration: 0.85, delay: delay + i * 0.05, ease: EASE }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
