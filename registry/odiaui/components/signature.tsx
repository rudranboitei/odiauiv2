"use client";

import * as React from "react";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { SignatureIcon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Saved = { w: number; s: string[] };
const KEY = "sigs";
const ink = "fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round]";
const Sig = () => <HugeiconsIcon icon={SignatureIcon} size={16} strokeWidth={1.7} />;

export type SignatureCardProps = {
  onSign?: (strokes: string[]) => void;
  /** "default" shows saved-signature controls. "simple" hides them. */
  variant?: "default" | "simple";
};

export default function SignatureCard({ onSign, variant = "default" }: SignatureCardProps) {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const pointer = React.useRef<number | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const [pad, animate] = useAnimate<HTMLDivElement>();
  const reduce = useReducedMotion();
  const [shown, setShown] = React.useState(false);
  const [strokes, setStrokes] = React.useState<string[]>([]);
  const [saved, setSaved] = React.useState<Saved[]>([]);
  const [manage, setManage] = React.useState(false);
  const [agree, setAgree] = React.useState(false);
  const [error, setError] = React.useState("");
  const [done, setDone] = React.useState(false);
  const [signed, setSigned] = React.useState(false);

  React.useEffect(() => {
    try { setSaved(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch {}
    return () => clearTimeout(timer.current);
  }, []);

  function store(list: Saved[]) {
    setSaved(list);
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
  }

  function open() {
    setDone(false);
    setError("");
    setShown(true);
    dialog.current?.showModal();
  }

  function close() {
    clearTimeout(timer.current);
    setShown(false);
  }

  function point(e: React.PointerEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return `${(e.clientX - r.left).toFixed(1)} ${(e.clientY - r.top).toFixed(1)}`;
  }

  function down(e: React.PointerEvent<SVGSVGElement>) {
    if (pointer.current !== null) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointer.current = e.pointerId;
    const p = point(e);
    setStrokes((s) => [...s, `M${p} L${p}`]);
    setError("");
  }

  function move(e: React.PointerEvent<SVGSVGElement>) {
    if (pointer.current !== e.pointerId) return;
    const p = point(e);
    setStrokes((s) => [...s.slice(0, -1), `${s[s.length - 1]} L${p}`]);
  }

  function up(e: React.PointerEvent<SVGSVGElement>) {
    if (pointer.current === e.pointerId) pointer.current = null;
  }

  function sign() {
    const message = !strokes.length ? "Please draw your signature first" : !agree ? "Please accept the terms before signing" : "";
    if (message) {
      setError(message);
      if (!reduce) animate(pad.current, { x: [0, -6, 5, -3, 0] }, { duration: 0.28 });
      return;
    }
    setDone(true);
    setSigned(true);
    onSign?.(strokes);
    timer.current = setTimeout(close, 1600);
  }

  const empty = !strokes.length;

  return (
    <>
      <Button size="lg" onClick={open}><Sig />{signed ? "View signature" : "Sign contract"}</Button>
      <dialog
        ref={dialog}
        aria-label="Sign the contract"
        onCancel={(e) => { e.preventDefault(); close(); }}
        className="m-auto w-[min(440px,calc(100%-20px))] overflow-visible bg-transparent p-0 backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      >
        <AnimatePresence onExitComplete={() => dialog.current?.close()}>
          {shown && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="relative max-h-[90dvh] space-y-3 overflow-y-auto rounded-3xl border border-neutral-200 bg-white p-3 text-sm text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
            >
              <div className="flex items-center justify-between pl-2">
                <p className="text-base font-semibold">Sign the contract</p>
                <Button variant="ghost" size="sm" onClick={close}>Close</Button>
              </div>

              <div ref={pad} className="rounded-2xl bg-neutral-100 p-2 dark:bg-neutral-900">
                <svg aria-label="Signature drawing area" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
                  className={cn("h-40 w-full cursor-crosshair touch-none stroke-[2.4]", ink)}>
                  {empty
                    ? <text x="50%" y="55%" textAnchor="middle" className="fill-neutral-500 stroke-none text-[13px]">Draw your signature here</text>
                    : strokes.map((d, i) => <path key={i} d={d} />)}
                </svg>
                <div className="flex justify-between">
                  <div>
                    <Button variant="ghost" size="sm" disabled={empty} onClick={() => setStrokes((s) => s.slice(0, -1))}>Undo</Button>
                    <Button variant="ghost" size="sm" disabled={empty} onClick={() => setStrokes([])}>Clear</Button>
                  </div>
                  {variant !== "simple" && (
                    <Button variant="ghost" size="sm" disabled={empty}
                      onClick={() => { store([{ w: pad.current.clientWidth - 16, s: strokes }, ...saved].slice(0, 3)); setManage(true); }}>
                      Save signature
                    </Button>
                  )}
                </div>
              </div>

              {manage && (
                <div className="flex flex-wrap items-center gap-2">
                  {saved.map((item, i) => (
                    <Button key={i} variant="secondary" aria-label={`Use signature ${i + 1}`} onClick={() => setStrokes(item.s)}>
                      <svg viewBox={`0 0 ${item.w} 160`} className={cn("!h-7 !w-16 stroke-[8]", ink)}>
                        {item.s.map((d, j) => <path key={j} d={d} />)}
                      </svg>
                    </Button>
                  ))}
                  {saved.length
                    ? <Button variant="ghost" size="sm" onClick={() => store([])}>Delete all</Button>
                    : <p className="text-neutral-500">No saved signatures yet.</p>}
                </div>
              )}

              <label className="flex cursor-pointer gap-3 rounded-2xl border border-neutral-200 p-3 text-[13px] dark:border-neutral-800">
                <input type="checkbox" checked={agree} onChange={(e) => { setAgree(e.target.checked); setError(""); }} className="mt-0.5 size-4 shrink-0 accent-neutral-900 dark:accent-white" />
                By signing, I confirm that I have read and agree to all contractual terms, which become legally binding.
              </label>
              {error && <p role="alert" className="px-2 text-red-600 dark:text-red-400">{error}</p>}

              <div className="flex justify-between gap-2">
                {variant !== "simple" ? (
                  <Button variant="ghost" aria-expanded={manage} onClick={() => setManage((v) => !v)}><Sig />Saved</Button>
                ) : <span />}
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={close}>Cancel</Button>
                  <Button disabled={done} onClick={sign}><Sig />Sign</Button>
                </div>
              </div>

              <AnimatePresence>
                {done && (
                  <motion.div role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="absolute inset-0 !m-0 grid place-content-center justify-items-center gap-3 rounded-3xl bg-white dark:bg-neutral-950">
                    <svg viewBox="0 0 24 24" className={cn("size-16 stroke-[1.7]", ink)}>
                      <motion.path d="M4 12.5l5 5L20 6.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.1, duration: 0.4 }} />
                    </svg>
                    <b>Contract signed</b>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
