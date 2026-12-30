"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastVariant = "default" | "success" | "warning" | "destructive";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
}

type Listener = (items: ToastItem[]) => void;

let queue: ToastItem[] = [];
const listeners = new Set<Listener>();

function emit() {
  for (const fn of listeners) fn([...queue]);
}

export function toast(input: Omit<ToastItem, "id"> & { duration?: number }) {
  const id = Math.random().toString(36).slice(2, 9);
  const { duration = 3200, ...rest } = input;
  queue = [...queue, { id, ...rest }].slice(-4);
  emit();
  if (duration > 0) {
    setTimeout(() => dismissToast(id), duration);
  }
  return id;
}

export function dismissToast(id: string) {
  queue = queue.filter((t) => t.id !== id);
  emit();
}

function VariantIcon({ variant = "default" }: { variant?: ToastVariant }) {
  switch (variant) {
    case "success":
      return <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />;
    case "warning":
      return <AlertTriangle className="size-4 shrink-0 text-amber-500" />;
    case "destructive":
      return <XCircle className="size-4 shrink-0 text-red-500" />;
    default:
      return <Info className="size-4 shrink-0 text-muted-foreground" />;
  }
}

export function Toaster({
  variant = "default",
  className,
}: {
  variant?: ToastVariant;
  className?: string;
}) {
  const [items, setItems] = React.useState<ToastItem[]>([]);

  React.useEffect(() => {
    listeners.add(setItems);
    setItems([...queue]);
    return () => {
      listeners.delete(setItems);
    };
  }, []);

  return (
    <div
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed bottom-4 right-4 z-[110] flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0",
        className,
      )}
    >
      <AnimatePresence initial={false}>
        {items.map((item) => {
          const tone = item.variant ?? variant;
          return (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-line bg-surface px-4 py-3 shadow-xl"
            >
              <div className="mt-0.5">
                <VariantIcon variant={tone} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold text-fg">{item.title}</div>
                {item.description && (
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.description}</p>
                )}
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismissToast(item.id)}
                className="text-muted-foreground transition-colors hover:text-fg"
              >
                <X className="size-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export default Toaster;
