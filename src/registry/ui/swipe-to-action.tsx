"use client";
import * as React from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type SwipeAction = {
  label: string;
  icon?: React.ReactNode;
  /** Tailwind classes for the revealed background, e.g. "bg-emerald-600 text-white". */
  className?: string;
  onAction: () => void;
};

type SwipeToActionProps = {
  children: React.ReactNode;
  /** Revealed by swiping right. */
  leftAction?: SwipeAction;
  /** Revealed by swiping left. */
  rightAction?: SwipeAction;
  /** Fraction of the row width that triggers the action. */
  threshold?: number;
  className?: string;
};

function SwipeToAction({ children, leftAction, rightAction, threshold = 0.35, className }: SwipeToActionProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const leftOpacity = useTransform(x, [0, 60], [0, 1]);
  const rightOpacity = useTransform(x, [-60, 0], [1, 0]);

  const settle = async (to: number, action?: SwipeAction) => {
    const width = ref.current?.offsetWidth ?? 300;
    if (action) {
      await animate(x, to * width, { duration: 0.18 }).finished;
      action.onAction();
      animate(x, 0, { type: "spring", stiffness: 500, damping: 40 });
    } else {
      animate(x, 0, { type: "spring", stiffness: 500, damping: 40 });
    }
  };

  return (
    <div ref={ref} data-slot="swipe-to-action" className={cn("relative overflow-hidden rounded-xl border", className)}>
      {leftAction && (
        <motion.div style={{ opacity: leftOpacity }} aria-hidden className={cn("absolute inset-y-0 left-0 flex w-full items-center gap-2 pl-5 text-sm font-medium", leftAction.className ?? "bg-emerald-600 text-white")}>
          {leftAction.icon}{leftAction.label}
        </motion.div>
      )}
      {rightAction && (
        <motion.div style={{ opacity: rightOpacity }} aria-hidden className={cn("absolute inset-y-0 right-0 flex w-full items-center justify-end gap-2 pr-5 text-sm font-medium", rightAction.className ?? "bg-destructive text-white")}>
          {rightAction.label}{rightAction.icon}
        </motion.div>
      )}
      <motion.div
        role="group"
        tabIndex={0}
        aria-label={[leftAction && `Arrow right: ${leftAction.label}`, rightAction && `Arrow left: ${rightAction.label}`].filter(Boolean).join(", ") || undefined}
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: rightAction ? 0.7 : 0.05, right: leftAction ? 0.7 : 0.05 }}
        style={{ x, touchAction: "pan-y" }}
        onDragEnd={(_, info) => {
          const width = ref.current?.offsetWidth ?? 300;
          const ratio = info.offset.x / width;
          if (ratio > threshold && leftAction) settle(1, leftAction);
          else if (ratio < -threshold && rightAction) settle(-1, rightAction);
          else settle(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" && leftAction) { e.preventDefault(); settle(1, leftAction); }
          if (e.key === "ArrowLeft" && rightAction) { e.preventDefault(); settle(-1, rightAction); }
        }}
        className="relative cursor-grab bg-background outline-none focus-visible:ring-2 focus-visible:ring-ring/60 active:cursor-grabbing"
      >
        {children}
      </motion.div>
    </div>
  );
}
export { SwipeToAction, type SwipeAction };
