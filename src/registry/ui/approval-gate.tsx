"use client";
import * as React from "react";
import { Check, ShieldAlert, ShieldCheck, ShieldQuestion, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Risk = "low" | "medium" | "high";
type Decision = { approved: boolean; remember: boolean; reason?: string };

type ApprovalGateProps = {
  /** What the agent wants to do, in a sentence. */
  action: string;
  /** The exact command, path or request, shown in a code box. */
  detail?: string;
  risk?: Risk;
  /** Short bullets on what will change. */
  effects?: string[];
  onDecision?: (d: Decision) => void;
  /** Allow "Always allow this" checkbox. */
  allowRemember?: boolean;
  className?: string;
};

const risks: Record<Risk, { label: string; cls: string; Icon: typeof ShieldCheck }> = {
  low: { label: "Low risk", cls: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400", Icon: ShieldCheck },
  medium: { label: "Medium risk", cls: "bg-amber-500/10 text-amber-700 dark:text-amber-400", Icon: ShieldQuestion },
  high: { label: "High risk", cls: "bg-destructive/10 text-destructive", Icon: ShieldAlert },
};

function ApprovalGate({ action, detail, risk = "medium", effects, onDecision, allowRemember = true, className }: ApprovalGateProps) {
  const [state, setState] = React.useState<"pending" | "approved" | "denied">("pending");
  const [remember, setRemember] = React.useState(false);
  const [denying, setDenying] = React.useState(false);
  const [reason, setReason] = React.useState("");
  const { label, cls, Icon } = risks[risk];

  const decide = (approved: boolean) => {
    setState(approved ? "approved" : "denied");
    onDecision?.({ approved, remember: approved && remember, reason: approved ? undefined : reason || undefined });
  };

  return (
    <div
      data-slot="approval-gate"
      data-state={state}
      role="group"
      aria-label="Approval required"
      onKeyDown={(e) => { if (state !== "pending") return; if (e.key === "Escape") setDenying(false); }}
      className={cn("w-full max-w-md overflow-hidden rounded-2xl border bg-card", state === "approved" && "border-emerald-500/40", state === "denied" && "border-destructive/40", className)}
    >
      <div className="flex items-start gap-3 p-4">
        <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", cls)}><Icon className="size-[18px]" /></span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">Approval needed</p>
            <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", cls)}>{label}</span>
          </div>
          <p className="mt-1 text-sm font-medium">{action}</p>
          {detail && <pre className="mt-3 overflow-x-auto rounded-lg border bg-muted/50 p-2.5 font-mono text-xs">{detail}</pre>}
          {effects && effects.length > 0 && (
            <ul className="mt-3 grid gap-1.5 text-sm text-muted-foreground">
              {effects.map((e) => <li key={e} className="flex gap-2"><span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground" />{e}</li>)}
            </ul>
          )}
        </div>
      </div>

      {state === "pending" ? (
        <div className="grid gap-3 border-t p-4">
          {denying && (
            <input autoFocus value={reason} onChange={(e) => setReason(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); decide(false); } }} placeholder="Tell the agent why (optional)" className="h-9 rounded-lg border bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30" />
          )}
          {allowRemember && !denying && (
            <label className="flex items-center gap-2 text-sm text-muted-foreground"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-4 accent-[var(--primary)]" />Always allow this kind of action</label>
          )}
          <div className="flex gap-2">
            <button onClick={() => (denying ? decide(false) : setDenying(true))} className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border text-sm font-medium outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/60"><X className="size-4" />{denying ? "Confirm deny" : "Deny"}</button>
            {!denying && <button onClick={() => decide(true)} className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-primary text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60"><Check className="size-4" />Approve</button>}
          </div>
        </div>
      ) : (
        <p role="status" className={cn("flex items-center gap-2 border-t px-4 py-3 text-sm font-medium", state === "approved" ? "text-emerald-600" : "text-destructive")}>
          {state === "approved" ? <><Check className="size-4" />Approved{remember && " · always allowed"}</> : <><X className="size-4" />Denied{reason && <span className="font-normal text-muted-foreground"> · {reason}</span>}</>}
        </p>
      )}
    </div>
  );
}
export { ApprovalGate, type Decision, type Risk };
