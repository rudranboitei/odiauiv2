"use client";

import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export type HoldToDeleteProps = {
  /** Called when the hold completes. Return a promise; a rejection shows the error state. */
  onConfirm: () => void | Promise<void>;
  /** If provided, the "Deleted" row shows an Undo button that calls this. */
  onUndo?: () => void | Promise<void>;
  /** How long the user must hold, in ms. */
  holdDuration?: number;
  /** "icon" is the neutral default. "pixel" is the playful creature. */
  variant?: "icon" | "pixel";
  /** Pill width in px. Height is fixed at 52. */
  width?: number;
  disabled?: boolean;
  label?: string;
  hintLabel?: string;
  errorLabel?: string;
  deletedLabel?: string;
  undoLabel?: string;
  className?: string;
};

type Status = "idle" | "holding" | "hint" | "busy" | "error" | "done";

/* -------------------------------------------------------------------------- */
/*  Constants                                                                 */
/* -------------------------------------------------------------------------- */

const H = 52; // pill height (px)
const C = 20; // creature / icon width (px)
const I = 16; // inset (px). (H - C) / 2 keeps the collapsed circle centred.
const EASE = [0.65, 0, 0.25, 1] as const;

const pix = (rows: string[]) =>
  rows
    .flatMap((r, y) => [...r].map((c, x) => (c === "X" ? `M${x} ${y}h1v1h-1z` : "")))
    .join("");

const CLOSED = pix([
  "...XXXX...",
  "..XXXXXX..",
  ".XXXX.XXX.",
  ".XXXXXXXX.",
  ".XXXXX..X.",
  ".XXXXXXXX.",
  ".XXXXXXXX.",
  "..XXXXXX..",
  "...XXXX...",
]);
const OPEN = pix([
  "...XXXX...",
  "..XXXXXX..",
  ".XXXX.XXX.",
  ".XXXXXX...",
  ".XXXX.....",
  ".XXXX.....",
  ".XXXXXX...",
  "..XXXXXX..",
  "...XXXX...",
]);

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export function HoldToDelete({
  onConfirm,
  onUndo,
  holdDuration = 1200,
  variant = "icon",
  width = 208,
  disabled = false,
  label = "Hold to delete",
  hintLabel = "Press and hold",
  errorLabel = "Failed. Try again",
  deletedLabel = "Deleted",
  undoLabel = "Undo",
  className = "",
}: HoldToDeleteProps) {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [showResult, setShowResult] = useState(false);
  const [live, setLive] = useState("");

  const p = useMotionValue(0); // 0..1 hold progress, drives everything via --p
  const w = useMotionValue(width); // pill width, collapses on success
  const shell = useMotionValue(1); // 1 = visible, 0 = gone
  const x = useMotionValue(0); // shake
  const shellScale = useTransform(shell, [0, 1], [0.6, 1]);
  const fillOpacity = useTransform(p, [0, 0.03], [0, 1]);
  const lid = useTransform(p, [0, 1], [0, -28]);

  const statusRef = useRef<Status>("idle");
  const startedAt = useRef(0);
  const progress = useRef<ReturnType<typeof animate> | null>(null);
  const timers = useRef<number[]>([]);
  const mounted = useRef(true);

  const go = useCallback((s: Status) => {
    statusRef.current = s;
    setStatus(s);
  }, []);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const dur = (s: number) => (reduce ? 0.01 : s);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      progress.current?.stop();
      clearTimers();
    };
  }, []);

  useEffect(() => {
    if (statusRef.current === "idle") w.set(width);
  }, [width, w]);

  const shake = () => {
    if (!reduce) animate(x, [0, -4, 4, -2, 0], { duration: 0.3 });
  };
  const buzz = (pattern: number | number[]) => {
    try {
      navigator.vibrate?.(pattern);
    } catch {
      /* unsupported */
    }
  };

  const collapse = async () => {
    go("done");
    await animate(w, H, { duration: dur(0.5), ease: EASE });
    await animate(shell, 0, { duration: dur(0.28), ease: "easeInOut" });
    if (!mounted.current) return;
    setShowResult(true);
    setLive(deletedLabel);
  };

  const fail = () => {
    go("error");
    setLive(errorLabel);
    animate(p, 0, { duration: dur(0.35), ease: "easeOut" });
    shake();
    buzz([30, 40, 30]);
    later(2600, () => statusRef.current === "error" && go("idle"));
  };

  const commit = async () => {
    if (statusRef.current !== "holding") return;
    p.set(1);
    go("busy");
    setLive("Deleting");
    buzz(20);
    try {
      await onConfirm();
    } catch {
      if (mounted.current) fail();
      return;
    }
    if (mounted.current) await collapse();
  };

  const holdStart = () => {
    if (disabled) return;
    if (statusRef.current !== "idle" && statusRef.current !== "hint") return;
    clearTimers();
    startedAt.current = performance.now();
    go("holding");
    progress.current?.stop();
    progress.current = animate(p, 1, {
      duration: (holdDuration / 1000) * (1 - p.get()),
      ease: "linear",
      onComplete: () => void commit(),
    });
  };

  const holdEnd = () => {
    if (statusRef.current !== "holding") return;
    progress.current?.stop();
    const quickTap = performance.now() - startedAt.current < 280 && p.get() < 0.3;
    progress.current = animate(p, 0, {
      duration: dur(0.3 * Math.max(p.get(), 0.2)),
      ease: "easeOut",
    });
    if (quickTap) {
      go("hint");
      shake();
      later(1300, () => statusRef.current === "hint" && go("idle"));
    } else {
      go("idle");
    }
  };

  const undo = async () => {
    await onUndo?.();
    if (!mounted.current) return;
    setShowResult(false);
    w.set(width);
    p.set(0);
    shell.set(0);
    go("idle");
    setLive("Restored");
    animate(shell, 1, { duration: dur(0.34), ease: [0.2, 0.9, 0.2, 1] });
  };

  const text =
    status === "hint" ? hintLabel : status === "error" ? errorLabel : label;
  const busy = status === "holding" || status === "busy";
  const toggle = (on: number[], off: number[]) => (busy ? on : off);
  const frame = {
    duration: 0.36,
    repeat: Infinity,
    ease: "linear" as const,
    times: [0, 0.5, 0.5, 1],
  };

  const bg = disabled
    ? "bg-[var(--hd-dis-bg,#e4e4e7)] dark:bg-[var(--hd-dis-bg,#1c1c20)] text-[var(--hd-dis-fg,#a1a1aa)] dark:text-[var(--hd-dis-fg,#5e5e67)] cursor-not-allowed"
    : "bg-[var(--hd-base,#18181b)] dark:bg-[var(--hd-base,#2a2a30)] text-[var(--hd-on,#fafafa)] cursor-pointer";

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-slot="hold-to-delete"
        data-status={status}
        className={`relative grid place-items-center ${className}`}
        style={{ height: H }}
      >
        <motion.button
          type="button"
          data-testid="hold-to-delete"
          data-status={status}
          aria-label={text}
          aria-disabled={disabled || undefined}
          onPointerDown={(e) => {
            if (e.button > 0) return;
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {
              /* not supported */
            }
            holdStart();
          }}
          onPointerUp={holdEnd}
          onPointerCancel={holdEnd}
          onLostPointerCapture={holdEnd}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              holdStart();
            }
          }}
          onKeyUp={(e) => (e.key === " " || e.key === "Enter") && holdEnd()}
          onBlur={holdEnd}
          style={
            {
              "--p": p,
              width: w,
              height: H,
              x,
              scale: shellScale,
              opacity: shell,
              pointerEvents: status === "done" ? "none" : undefined,
              WebkitTouchCallout: "none",
            } as unknown as CSSProperties
          }
          className={`relative isolate block touch-none select-none overflow-hidden rounded-full text-[15px] font-semibold tracking-[-0.005em] outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--hd-accent,#e5484d)] ${bg}`}
        >
          {/* red trail that follows the icon */}
          <motion.span
            aria-hidden
            className="absolute -top-px -left-px z-0 rounded-full bg-[var(--hd-accent,#e5484d)]"
            style={{
              height: H + 2,
              opacity: fillOpacity,
              width: `calc(1px + ${I}px + ${C / 2}px + var(--p) * (100% - ${2 * I + C}px) + var(--p) * var(--p) * ${I + C / 2}px)`,
            }}
          />

          {/* label, eaten from the left by the icon */}
          <span
            aria-hidden
            className={`absolute inset-0 z-[1] flex items-center justify-center whitespace-nowrap transition-opacity duration-200 ${
              status === "done" ? "opacity-0" : ""
            } ${status === "error" ? "text-[var(--hd-err,#ff9aa0)]" : ""}`}
            style={
              {
                paddingLeft: I + C + 8,
                paddingRight: I,
                "--x": `calc(${I + C + 4}px + var(--p) * (100% - ${2 * I + C}px))`,
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent var(--x), #000 calc(var(--x) + 14px))",
                maskImage:
                  "linear-gradient(90deg, transparent var(--x), #000 calc(var(--x) + 14px))",
              } as unknown as CSSProperties
            }
          >
            {text}
          </span>

          {/* the eater */}
          <span
            aria-hidden
            data-variant={variant}
            className={`absolute z-[2] block ${disabled ? "" : "text-white"}`}
            style={{
              width: C,
              height: 18,
              top: (H - 18) / 2,
              left: `calc(${I}px + var(--p) * (100% - ${2 * I + C}px))`,
            }}
          >
            {variant === "pixel" ? (
              <motion.svg
                viewBox="0 0 10 9"
                fill="currentColor"
                shapeRendering="crispEdges"
                className="block size-full"
                animate={{ y: toggle([0, 0, -1, -1], [0, 0, 0, 0]) }}
                transition={busy ? frame : { duration: 0 }}
              >
                <motion.path
                  d={CLOSED}
                  animate={{ opacity: toggle([1, 1, 0, 0], [1, 1, 1, 1]) }}
                  transition={busy ? frame : { duration: 0 }}
                />
                <motion.path
                  d={OPEN}
                  animate={{ opacity: toggle([0, 0, 1, 1], [0, 0, 0, 0]) }}
                  transition={busy ? frame : { duration: 0 }}
                />
              </motion.svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="block size-full overflow-visible"
              >
                <path d="M6.5 9.5l.9 8.7a2 2 0 0 0 2 1.8h5.2a2 2 0 0 0 2-1.8l.9-8.7" />
                <path d="M10.3 12.8v4M13.7 12.8v4" />
                <motion.g style={{ rotate: lid, originX: 0, originY: 1 }}>
                  <path d="M4.5 6.5h15" />
                  <path d="M9.5 6.5v-1a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1" />
                </motion.g>
              </svg>
            )}
          </span>
        </motion.button>

        <AnimatePresence>
          {showResult && (
            <motion.div
              key="result"
              data-testid="hold-to-delete-result"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.35, ease: [0.2, 0.9, 0.2, 1] }}
              className="absolute inset-0 flex items-center justify-center gap-3.5"
            >
              <span className="inline-flex items-center gap-2 text-[15px] font-semibold">
                <span className="grid size-[22px] place-items-center rounded-full bg-[var(--hd-accent,#e5484d)] text-white">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-[13px]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                {deletedLabel}
              </span>
              {onUndo && (
                <button
                  type="button"
                  onClick={() => void undo()}
                  className="rounded-full bg-neutral-100 px-4 py-2 text-[15px] font-semibold outline-none hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current dark:bg-neutral-800 dark:hover:bg-neutral-700"
                >
                  {undoLabel}
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <span role="status" aria-live="polite" className="sr-only">
          {live}
        </span>
      </div>
    </MotionConfig>
  );
}

export default HoldToDelete;
