"use client";
import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = {
  id: string;
  title: string;
  description?: string;
  content: React.ReactNode;
  /** Return an error message to block "Next", or undefined/true when valid. */
  validate?: () => string | boolean | undefined | Promise<string | boolean | undefined>;
};

type MultiStepFormProps = {
  steps: Step[];
  onComplete?: () => void | Promise<void>;
  submitLabel?: string;
  className?: string;
};

function MultiStepForm({ steps, onComplete, submitLabel = "Finish", className }: MultiStepFormProps) {
  const [index, setIndex] = React.useState(0);
  const [dir, setDir] = React.useState(1);
  const [error, setError] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const step = steps[index];
  const last = index === steps.length - 1;

  const go = (to: number) => { setDir(to > index ? 1 : -1); setError(null); setIndex(to); };

  const next = async () => {
    setBusy(true);
    try {
      const r = await step.validate?.();
      if (typeof r === "string" && r) { setError(r); return; }
      if (r === false) { setError("Please check this step."); return; }
      if (last) { await onComplete?.(); setDone(true); } else go(index + 1);
    } finally { setBusy(false); }
  };

  return (
    <form
      data-slot="multi-step-form"
      onSubmit={(e) => { e.preventDefault(); next(); }}
      className={cn("w-full max-w-lg rounded-2xl border bg-card", className)}
    >
      <ol className="flex items-center gap-2 border-b p-4" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s.id} className="flex flex-1 items-center gap-2" aria-current={i === index && !done ? "step" : undefined}>
            <button type="button" disabled={i > index || done} onClick={() => go(i)} className={cn("flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/60", i < index || done ? "border-primary bg-primary text-primary-foreground" : i === index ? "border-primary" : "text-muted-foreground")}>
              {i < index || done ? <Check className="size-3.5" /> : i + 1}
            </button>
            <span className={cn("hidden truncate text-xs font-medium sm:block", i > index && !done && "text-muted-foreground")}>{s.title}</span>
            {i < steps.length - 1 && <span className="h-px flex-1 bg-border"><span className="block h-full bg-primary transition-all duration-300" style={{ width: i < index || done ? "100%" : "0%" }} /></span>}
          </li>
        ))}
      </ol>

      <div className="relative overflow-hidden p-5">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          {done ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center gap-2 py-10 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600"><Check className="size-6" /></span>
              <p className="text-lg font-semibold tracking-tight">All done</p>
              <p className="text-sm text-muted-foreground">Your answers were submitted.</p>
            </motion.div>
          ) : (
            <motion.div key={step.id} custom={dir} initial={{ opacity: 0, x: dir * 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -28 }} transition={{ duration: 0.2 }} className="grid gap-4">
              <div><h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>{step.description && <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>}</div>
              {step.content}
              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!done && (
        <div className="flex items-center justify-between border-t p-4">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className="inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-medium outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/60 disabled:invisible"><ArrowLeft className="size-4" /> Back</button>
          <span className="font-mono text-xs text-muted-foreground">{index + 1} / {steps.length}</span>
          <button type="submit" disabled={busy} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:opacity-60">
            {last ? submitLabel : "Next"} {!last && <ArrowRight className="size-4" />}
          </button>
        </div>
      )}
    </form>
  );
}
export { MultiStepForm, type Step };
