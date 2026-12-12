"use client";
import * as React from "react";
import { Check, Columns2, Rows2, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Op = { type: "eq" | "add" | "del"; text: string };
type Hunk = { id: number; ops: Op[] };
type Block = { kind: "eq"; lines: string[] } | { kind: "change"; hunk: Hunk };

/** Line diff by longest common subsequence. Fine for files up to a few thousand lines. */
function diffLines(a: string[], b: string[]): Op[] {
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ops: Op[] = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { ops.push({ type: "eq", text: a[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) ops.push({ type: "del", text: a[i++] });
    else ops.push({ type: "add", text: b[j++] });
  }
  while (i < n) ops.push({ type: "del", text: a[i++] });
  while (j < m) ops.push({ type: "add", text: b[j++] });
  return ops;
}

function toBlocks(ops: Op[]): Block[] {
  const blocks: Block[] = [];
  let hid = 0;
  for (const op of ops) {
    const lastB = blocks[blocks.length - 1];
    if (op.type === "eq") {
      if (lastB?.kind === "eq") lastB.lines.push(op.text); else blocks.push({ kind: "eq", lines: [op.text] });
    } else if (lastB?.kind === "change") lastB.hunk.ops.push(op);
    else blocks.push({ kind: "change", hunk: { id: hid++, ops: [op] } });
  }
  return blocks;
}

type Decision = "pending" | "accepted" | "rejected";

type AiDiffViewerProps = {
  before: string;
  after: string;
  filename?: string;
  /** Called with the resulting file text whenever a decision changes. Pending hunks count as accepted. */
  onResultChange?: (text: string) => void;
  defaultView?: "unified" | "split";
  className?: string;
};

function AiDiffViewer({ before, after, filename, onResultChange, defaultView = "unified", className }: AiDiffViewerProps) {
  const blocks = React.useMemo(() => toBlocks(diffLines(before.split("\n"), after.split("\n"))), [before, after]);
  const hunks = blocks.filter((b): b is Extract<Block, { kind: "change" }> => b.kind === "change").map((b) => b.hunk);
  const [decisions, setDecisions] = React.useState<Record<number, Decision>>({});
  const [view, setView] = React.useState(defaultView);
  const set = (id: number, d: Decision) => setDecisions((x) => ({ ...x, [id]: x[id] === d ? "pending" : d }));
  const setAll = (d: Decision) => setDecisions(Object.fromEntries(hunks.map((h) => [h.id, d])));

  React.useEffect(() => {
    if (!onResultChange) return;
    const out: string[] = [];
    for (const b of blocks) {
      if (b.kind === "eq") out.push(...b.lines);
      else { const rejected = decisions[b.hunk.id] === "rejected"; for (const o of b.hunk.ops) if (rejected ? o.type === "del" : o.type === "add") out.push(o.text); }
    }
    onResultChange(out.join("\n"));
  }, [decisions, blocks, onResultChange]);

  let oldNo = 0, newNo = 0;
  const added = hunks.reduce((a, h) => a + h.ops.filter((o) => o.type === "add").length, 0);
  const removed = hunks.reduce((a, h) => a + h.ops.filter((o) => o.type === "del").length, 0);

  const rowCls = (t: Op["type"], d: Decision) => cn("flex min-w-0 font-mono text-[13px] leading-6", t === "add" && "bg-emerald-500/10", t === "del" && "bg-destructive/10", d === "rejected" && t === "add" && "opacity-40 line-through", d === "accepted" && t === "del" && "opacity-40 line-through");
  const Num = ({ n }: { n?: number }) => <span aria-hidden className="w-10 shrink-0 pr-2 text-right text-muted-foreground/60 select-none">{n ?? ""}</span>;

  return (
    <div data-slot="ai-diff-viewer" className={cn("w-full overflow-hidden rounded-xl border bg-card", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2">
        <div className="flex items-center gap-3 text-sm"><span className="font-mono text-xs">{filename ?? "diff"}</span><span className="font-mono text-xs text-emerald-600">+{added}</span><span className="font-mono text-xs text-destructive">−{removed}</span></div>
        <div className="flex items-center gap-1">
          <button onClick={() => setAll("rejected")} className="h-7 rounded-full px-3 text-xs font-medium hover:bg-muted">Reject all</button>
          <button onClick={() => setAll("accepted")} className="h-7 rounded-full bg-primary px-3 text-xs font-medium text-primary-foreground">Accept all</button>
          <span className="mx-1 h-4 w-px bg-border" />
          <button aria-label="Unified view" aria-pressed={view === "unified"} onClick={() => setView("unified")} className={cn("rounded-md p-1.5", view === "unified" ? "bg-muted" : "text-muted-foreground")}><Rows2 className="size-4" /></button>
          <button aria-label="Split view" aria-pressed={view === "split"} onClick={() => setView("split")} className={cn("rounded-md p-1.5", view === "split" ? "bg-muted" : "text-muted-foreground")}><Columns2 className="size-4" /></button>
        </div>
      </div>
      <div className="max-h-[28rem] overflow-auto py-1">
        {blocks.map((b, bi) => {
          if (b.kind === "eq") return b.lines.map((l, i) => { oldNo++; newNo++; return <div key={`${bi}-${i}`} className={cn(rowCls("eq", "pending"), view === "split" && "grid grid-cols-2")}>{view === "split" ? (<><div className="flex"><Num n={oldNo} /><pre className="min-w-0 flex-1 px-2 whitespace-pre-wrap">{l || " "}</pre></div><div className="flex border-l"><Num n={newNo} /><pre className="min-w-0 flex-1 px-2 whitespace-pre-wrap">{l || " "}</pre></div></>) : (<><Num n={oldNo} /><Num n={newNo} /><pre className="min-w-0 flex-1 px-2 whitespace-pre-wrap">{l || " "}</pre></>)}</div>; });
          const d = decisions[b.hunk.id] ?? "pending";
          const dels = b.hunk.ops.filter((o) => o.type === "del"), adds = b.hunk.ops.filter((o) => o.type === "add");
          return (
            <div key={bi} className={cn("group relative my-1 border-y", d === "accepted" && "border-emerald-500/30", d === "rejected" && "border-destructive/30")}>
              <div className="absolute top-1 right-2 z-10 flex gap-1 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 max-sm:opacity-100">
                <button aria-label="Reject change" aria-pressed={d === "rejected"} onClick={() => set(b.hunk.id, "rejected")} className={cn("flex size-6 items-center justify-center rounded-md border bg-background", d === "rejected" && "border-destructive bg-destructive text-white")}><X className="size-3.5" /></button>
                <button aria-label="Accept change" aria-pressed={d === "accepted"} onClick={() => set(b.hunk.id, "accepted")} className={cn("flex size-6 items-center justify-center rounded-md border bg-background", d === "accepted" && "border-emerald-600 bg-emerald-600 text-white")}><Check className="size-3.5" /></button>
              </div>
              {view === "unified" ? b.hunk.ops.map((o, i) => { if (o.type === "del") oldNo++; else newNo++; return <div key={i} className={rowCls(o.type, d)}><Num n={o.type === "del" ? oldNo : undefined} /><Num n={o.type === "add" ? newNo : undefined} /><span aria-hidden className="w-4 shrink-0 text-center select-none">{o.type === "add" ? "+" : "−"}</span><pre className="min-w-0 flex-1 pr-10 whitespace-pre-wrap">{o.text || " "}</pre></div>; }) : (() => {
                const rows = Math.max(dels.length, adds.length);
                return Array.from({ length: rows }).map((_, i) => { const dl = dels[i], ad = adds[i]; if (dl) oldNo++; if (ad) newNo++; return (
                  <div key={i} className="grid grid-cols-2 font-mono text-[13px] leading-6">
                    <div className={cn("flex min-w-0", dl && "bg-destructive/10", d === "accepted" && dl && "opacity-40 line-through")}><Num n={dl ? oldNo : undefined} /><pre className="min-w-0 flex-1 px-2 whitespace-pre-wrap">{dl ? dl.text || " " : " "}</pre></div>
                    <div className={cn("flex min-w-0 border-l", ad && "bg-emerald-500/10", d === "rejected" && ad && "opacity-40 line-through")}><Num n={ad ? newNo : undefined} /><pre className="min-w-0 flex-1 px-2 pr-10 whitespace-pre-wrap">{ad ? ad.text || " " : " "}</pre></div>
                  </div>); });
              })()}
            </div>
          );
        })}
      </div>
    </div>
  );
}
export { AiDiffViewer };
