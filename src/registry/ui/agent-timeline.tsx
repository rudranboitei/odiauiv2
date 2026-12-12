"use client";
import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, Check, ChevronRight, Circle, Loader2, Sparkles, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";

type StepStatus = "pending" | "running" | "done" | "error";

type AgentStep = {
  id: string;
  title: string;
  kind?: "thinking" | "tool" | "message";
  status: StepStatus;
  /** Tool name, shown as a chip. */
  tool?: string;
  durationMs?: number;
  input?: string;
  output?: string;
};

const icon = (s: AgentStep) => {
  if (s.status === "running") return <Loader2 className="size-3.5 animate-spin" />;
  if (s.status === "done") return <Check className="size-3.5" />;
  if (s.status === "error") return <AlertTriangle className="size-3.5" />;
  return s.kind === "tool" ? <Wrench className="size-3.5" /> : s.kind === "thinking" ? <Sparkles className="size-3.5" /> : <Circle className="size-3" />;
};

const ring: Record<StepStatus, string> = {
  pending: "border-border text-muted-foreground",
  running: "border-primary text-foreground",
  done: "border-emerald-500/50 bg-emerald-500/10 text-emerald-600",
  error: "border-destructive/50 bg-destructive/10 text-destructive",
};

const fmt = (ms?: number) => (ms == null ? "" : ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(1)}s`);

function AgentTimeline({ steps, className }: { steps: AgentStep[]; className?: string }) {
  const [open, setOpen] = React.useState<Set<string>>(new Set());
  const toggle = (id: string) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const total = steps.reduce((a, s) => a + (s.durationMs ?? 0), 0);

  return (
    <div data-slot="agent-timeline" className={cn("w-full max-w-xl rounded-2xl border bg-card", className)}>
      <div className="flex items-center justify-between border-b px-4 py-3">
        <p className="text-sm font-medium">Agent run</p>
        <p className="font-mono text-xs text-muted-foreground">{steps.filter((s) => s.status === "done").length}/{steps.length} steps · {fmt(total) || "0ms"}</p>
      </div>
      <ol className="p-4">
        {steps.map((s, i) => {
          const expandable = Boolean(s.input || s.output);
          const isOpen = open.has(s.id);
          return (
            <li key={s.id} className="relative flex gap-3 pb-5 last:pb-0">
              {i < steps.length - 1 && <span aria-hidden className="absolute top-7 bottom-0 left-[13px] w-px bg-border" />}
              <span className={cn("relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full border bg-background", ring[s.status])}>{icon(s)}</span>
              <div className="min-w-0 flex-1">
                <button
                  type="button"
                  disabled={!expandable}
                  aria-expanded={expandable ? isOpen : undefined}
                  onClick={() => toggle(s.id)}
                  className={cn("flex w-full items-center gap-2 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/60", expandable && "cursor-pointer")}
                >
                  <span className={cn("truncate text-sm font-medium", s.status === "pending" && "text-muted-foreground")}>{s.title}</span>
                  {s.tool && <span className="shrink-0 rounded-md border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">{s.tool}</span>}
                  <span className="ml-auto shrink-0 font-mono text-[11px] text-muted-foreground">{fmt(s.durationMs)}</span>
                  {expandable && <ChevronRight className={cn("size-4 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-90")} />}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="mt-2 grid gap-2">
                        {s.input && <Block label="Input" text={s.input} />}
                        {s.output && <Block label="Output" text={s.output} error={s.status === "error"} />}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Block({ label, text, error }: { label: string; text: string; error?: boolean }) {
  return (
    <div>
      <p className="mb-1 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">{label}</p>
      <pre className={cn("max-h-40 overflow-auto rounded-lg border bg-muted/50 p-2.5 font-mono text-xs leading-5 whitespace-pre-wrap", error && "border-destructive/30 text-destructive")}>{text}</pre>
    </div>
  );
}
export { AgentTimeline, type AgentStep, type StepStatus };
