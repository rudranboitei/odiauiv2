"use client";
import * as React from "react";
import { Check, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

type HoldToDeleteProps = Omit<React.ComponentProps<"button">, "onClick"> & {
  /** Called once the button has been held for `duration` ms. */
  onConfirm?: () => void;
  /** Hold time in ms. */
  duration?: number;
  label?: string;
  holdingLabel?: string;
  doneLabel?: string;
};

function HoldToDelete({
  onConfirm, duration = 1200, label = "Hold to delete", holdingLabel = "Keep holding…", doneLabel = "Deleted",
  className, disabled, ...props
}: HoldToDeleteProps) {
  const [progress, setProgress] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const raf = React.useRef<number | null>(null);
  const start = React.useRef(0);

  const stop = React.useCallback((reset = true) => {
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = null;
    if (reset) setProgress(0);
  }, []);

  const begin = React.useCallback(() => {
    if (disabled || done || raf.current) return;
    start.current = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start.current) / duration);
      setProgress(p);
      if (p >= 1) {
        raf.current = null;
        setDone(true);
        onConfirm?.();
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [disabled, done, duration, onConfirm]);

  React.useEffect(() => () => stop(false), [stop]);

  const holding = progress > 0 && !done;

  return (
    <button
      type="button"
      data-slot="hold-to-delete"
      data-state={done ? "done" : holding ? "holding" : "idle"}
      disabled={disabled}
      aria-label={done ? doneLabel : `${label}. Press and hold ${Math.round(duration / 100) / 10} seconds.`}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); begin(); }}
      onPointerUp={() => stop()}
      onPointerCancel={() => stop()}
      onPointerLeave={() => stop()}
      onKeyDown={(e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); begin(); } }}
      onKeyUp={(e) => { if (e.key === " " || e.key === "Enter") stop(); }}
      onBlur={() => stop()}
      onContextMenu={(e) => e.preventDefault()}
      className={cn(
        "relative inline-flex h-11 min-w-48 touch-none items-center justify-center gap-2 overflow-hidden rounded-full border border-destructive/40 px-6 text-sm font-medium text-destructive outline-none select-none focus-visible:ring-2 focus-visible:ring-destructive/40 disabled:opacity-50",
        done && "border-transparent text-white",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="absolute inset-0 origin-left bg-destructive" style={{ transform: `scaleX(${done ? 1 : progress})`, transition: holding ? "none" : "transform 200ms ease-out" }} />
      <span className="relative flex items-center gap-2" style={{ mixBlendMode: "normal" }}>
        {done ? <Check className="size-4" /> : <Trash2 className="size-4" />}
        <span className={cn(progress > 0.5 && "text-white")}>{done ? doneLabel : holding ? holdingLabel : label}</span>
      </span>
    </button>
  );
}
export { HoldToDelete };
