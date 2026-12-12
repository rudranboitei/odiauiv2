"use client";
import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Undo2 } from "lucide-react";
import { cn } from "@/lib/utils";

type UndoOptions = {
  /** Message shown in the bar, e.g. "Invoice archived". */
  label: string;
  /** Runs when the countdown ends without an undo. Persist the change here. */
  onCommit?: () => void;
  /** Runs when the user presses Undo (or Cmd/Ctrl+Z). Restore the previous state here. */
  onUndo?: () => void;
  /** Countdown in ms. */
  duration?: number;
};

type Entry = Required<Pick<UndoOptions, "label" | "duration">> & Pick<UndoOptions, "onCommit" | "onUndo"> & { id: number };

const UndoContext = React.createContext<{ run: (o: UndoOptions) => void } | null>(null);

/** Optimistic-UI helper: apply the change first, then call run() so it can be undone. */
function useUndo() {
  const ctx = React.useContext(UndoContext);
  if (!ctx) throw new Error("useUndo must be used inside <UndoProvider>");
  return ctx.run;
}

function UndoProvider({ children, className }: { children: React.ReactNode; className?: string }) {
  const [entries, setEntries] = React.useState<Entry[]>([]);
  const timers = React.useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const counter = React.useRef(0);
  const entriesRef = React.useRef<Entry[]>([]);
  entriesRef.current = entries;

  const remove = React.useCallback((id: number) => setEntries((e) => e.filter((x) => x.id !== id)), []);

  const commit = React.useCallback((id: number) => {
    const e = entriesRef.current.find((x) => x.id === id);
    clearTimeout(timers.current.get(id)); timers.current.delete(id);
    if (e) { remove(id); e.onCommit?.(); }
  }, [remove]);

  const undo = React.useCallback((id: number) => {
    const e = entriesRef.current.find((x) => x.id === id);
    clearTimeout(timers.current.get(id)); timers.current.delete(id);
    if (e) { remove(id); e.onUndo?.(); }
  }, [remove]);

  const run = React.useCallback((o: UndoOptions) => {
    const id = ++counter.current;
    const duration = o.duration ?? 6000;
    setEntries((e) => [...e.slice(-2), { id, label: o.label, duration, onCommit: o.onCommit, onUndo: o.onUndo }]);
    timers.current.set(id, setTimeout(() => commit(id), duration));
  }, [commit]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === "z") {
        const t = e.target as HTMLElement | null;
        if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
        const latest = entriesRef.current.at(-1);
        if (latest) { e.preventDefault(); undo(latest.id); }
      }
    };
    window.addEventListener("keydown", onKey);
    const t = timers.current;
    return () => { window.removeEventListener("keydown", onKey); t.forEach(clearTimeout); };
  }, [undo]);

  return (
    <UndoContext.Provider value={{ run }}>
      {children}
      <div role="status" aria-live="polite" className={cn("pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex flex-col items-center gap-2", className)}>
        <AnimatePresence initial={false}>
          {entries.map((e) => (
            <motion.div
              key={e.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              className="pointer-events-auto relative flex w-[min(24rem,calc(100vw-2rem))] items-center gap-3 overflow-hidden rounded-xl bg-primary py-2.5 pr-2.5 pl-4 text-sm text-primary-foreground shadow-xl"
            >
              <span className="flex-1">{e.label}</span>
              <button onClick={() => undo(e.id)} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary-foreground/15 px-3 text-[13px] font-medium outline-none hover:bg-primary-foreground/25 focus-visible:ring-2 focus-visible:ring-primary-foreground/60">
                <Undo2 className="size-3.5" /> Undo
              </button>
              <span aria-hidden className="absolute bottom-0 left-0 h-0.5 origin-left bg-primary-foreground/60" style={{ width: "100%", animation: `odia-undo ${e.duration}ms linear forwards` }} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <style>{"@keyframes odia-undo{from{transform:scaleX(1)}to{transform:scaleX(0)}}"}</style>
    </UndoContext.Provider>
  );
}
export { UndoProvider, useUndo };
