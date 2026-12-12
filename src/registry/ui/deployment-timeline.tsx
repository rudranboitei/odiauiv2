"use client";
import * as React from "react";
import { AlertCircle, CheckCircle2, CircleSlash, GitBranch, GitCommitHorizontal, Loader2, Rocket, Undo2 } from "lucide-react";
import { cn } from "@/lib/utils";

type DeployStatus = "building" | "ready" | "error" | "canceled";

type Deployment = {
  id: string;
  message: string;
  branch: string;
  commit: string;
  author: string;
  environment: "production" | "preview";
  status: DeployStatus;
  /** ISO time the deployment started. */
  startedAt: string;
  durationMs?: number;
  /** True for the deployment currently serving traffic. */
  current?: boolean;
};

type DeploymentTimelineProps = {
  deployments: Deployment[];
  onPromote?: (d: Deployment) => void;
  onRollback?: (d: Deployment) => void;
  onCancel?: (d: Deployment) => void;
  className?: string;
};

const meta: Record<DeployStatus, { label: string; cls: string; Icon: typeof Rocket }> = {
  building: { label: "Building", cls: "text-amber-600 border-amber-500/40 bg-amber-500/10", Icon: Loader2 },
  ready: { label: "Ready", cls: "text-emerald-600 border-emerald-500/40 bg-emerald-500/10", Icon: CheckCircle2 },
  error: { label: "Failed", cls: "text-destructive border-destructive/40 bg-destructive/10", Icon: AlertCircle },
  canceled: { label: "Canceled", cls: "text-muted-foreground border-border bg-muted", Icon: CircleSlash },
};

const dur = (ms: number) => { const s = Math.floor(ms / 1000); return s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`; };

function Elapsed({ since }: { since: string }) {
  const [now, setNow] = React.useState<number | null>(null);
  React.useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  return <>{now === null ? "…" : dur(Math.max(0, now - new Date(since).getTime()))}</>;
}

function ago(iso: string, now: number) {
  const s = Math.max(0, Math.floor((now - new Date(iso).getTime()) / 1000));
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

function DeploymentTimeline({ deployments, onPromote, onRollback, onCancel, className }: DeploymentTimelineProps) {
  const [now, setNow] = React.useState<number | null>(null);
  React.useEffect(() => setNow(Date.now()), []);
  return (
    <ol data-slot="deployment-timeline" className={cn("w-full max-w-2xl", className)}>
      {deployments.map((d, i) => {
        const m = meta[d.status];
        return (
          <li key={d.id} className="relative flex gap-4 pb-5 last:pb-0">
            {i < deployments.length - 1 && <span aria-hidden className="absolute top-9 bottom-0 left-[15px] w-px bg-border" />}
            <span className={cn("relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border", m.cls)}><m.Icon className={cn("size-4", d.status === "building" && "animate-spin")} /></span>
            <div className="min-w-0 flex-1 rounded-xl border bg-card p-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="min-w-0 flex-1 truncate text-sm font-medium">{d.message}</p>
                <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-medium", m.cls)}>{m.label}</span>
                {d.current && <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground">Current</span>}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><GitBranch className="size-3" />{d.branch}</span>
                <span className="inline-flex items-center gap-1 font-mono"><GitCommitHorizontal className="size-3" />{d.commit.slice(0, 7)}</span>
                <span>{d.author}</span>
                <span className="rounded border px-1.5 font-mono text-[10px] uppercase">{d.environment}</span>
                <span className="ml-auto font-mono">{d.status === "building" ? <Elapsed since={d.startedAt} /> : d.durationMs != null ? dur(d.durationMs) : ""}{now !== null && <> · {ago(d.startedAt, now)}</>}</span>
              </div>
              {(d.status === "building" || (d.status === "ready" && !d.current)) && (
                <div className="mt-3 flex gap-2">
                  {d.status === "building" && <button onClick={() => onCancel?.(d)} className="h-7 rounded-full border px-3 text-xs font-medium hover:bg-muted">Cancel</button>}
                  {d.status === "ready" && d.environment === "preview" && <button onClick={() => onPromote?.(d)} className="inline-flex h-7 items-center gap-1.5 rounded-full bg-primary px-3 text-xs font-medium text-primary-foreground"><Rocket className="size-3" />Promote to production</button>}
                  {d.status === "ready" && d.environment === "production" && !d.current && <button onClick={() => onRollback?.(d)} className="inline-flex h-7 items-center gap-1.5 rounded-full border px-3 text-xs font-medium hover:bg-muted"><Undo2 className="size-3" />Roll back to this</button>}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
export { DeploymentTimeline, type Deployment, type DeployStatus };
