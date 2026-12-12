"use client";
import * as React from "react";
import { RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { JsonExplorer, type Json } from "@/components/ui/json-explorer";

type Delivery = {
  id: string;
  event: string;
  url: string;
  /** HTTP status the endpoint returned. 0 means no response (timeout). */
  status: number;
  attempt: number;
  at: string;
  durationMs: number;
  requestHeaders: Record<string, string>;
  payload: Json;
  response?: string;
};

type WebhookViewerProps = { deliveries: Delivery[]; onRetry?: (d: Delivery) => void | Promise<void>; className?: string };

const tone = (s: number) => (s >= 200 && s < 300 ? "bg-emerald-500" : s >= 300 && s < 500 ? "bg-amber-500" : "bg-destructive");
const label = (s: number) => (s === 0 ? "Timeout" : String(s));

function WebhookViewer({ deliveries, onRetry, className }: WebhookViewerProps) {
  const [filter, setFilter] = React.useState<"all" | "ok" | "failed">("all");
  const [sel, setSel] = React.useState(deliveries[0]?.id);
  const [tab, setTab] = React.useState<"payload" | "headers" | "response">("payload");
  const [retrying, setRetrying] = React.useState(false);
  const list = deliveries.filter((d) => filter === "all" || (filter === "ok" ? d.status >= 200 && d.status < 300 : !(d.status >= 200 && d.status < 300)));
  const cur = deliveries.find((d) => d.id === sel) ?? list[0];

  return (
    <div data-slot="webhook-viewer" className={cn("grid w-full overflow-hidden rounded-2xl border bg-card md:grid-cols-[18rem_1fr]", className)}>
      <div className="border-b md:border-r md:border-b-0">
        <div className="flex gap-1 border-b p-2" role="tablist" aria-label="Filter deliveries">
          {(["all", "ok", "failed"] as const).map((f) => <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)} className={cn("h-7 flex-1 rounded-full text-xs font-medium capitalize", filter === f ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted")}>{f}</button>)}
        </div>
        <ul className="max-h-80 overflow-auto md:max-h-[26rem]" role="listbox" aria-label="Deliveries">
          {list.map((d) => (
            <li key={d.id} role="option" aria-selected={cur?.id === d.id}>
              <button onClick={() => setSel(d.id)} className={cn("flex w-full items-center gap-3 border-b px-3 py-2.5 text-left outline-none last:border-b-0 hover:bg-muted/50 focus-visible:bg-muted", cur?.id === d.id && "bg-muted")}>
                <span className={cn("size-2 shrink-0 rounded-full", tone(d.status))} />
                <span className="min-w-0 flex-1"><span className="block truncate font-mono text-[13px]">{d.event}</span><span className="block truncate text-xs text-muted-foreground">{d.at}</span></span>
                <span className="font-mono text-xs text-muted-foreground">{label(d.status)}</span>
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="p-6 text-center text-sm text-muted-foreground">No deliveries.</li>}
        </ul>
      </div>

      {cur ? (
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b p-3">
            <div className="min-w-0"><p className="truncate font-mono text-sm font-medium">{cur.event}</p><p className="truncate text-xs text-muted-foreground">POST {cur.url} · attempt {cur.attempt} · {cur.durationMs}ms</p></div>
            <button disabled={retrying} onClick={async () => { setRetrying(true); try { await onRetry?.(cur); } finally { setRetrying(false); } }} className="inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium hover:bg-muted disabled:opacity-60"><RotateCw className={cn("size-3.5", retrying && "animate-spin")} />Retry</button>
          </div>
          <div className="flex gap-4 border-b px-3" role="tablist">
            {(["payload", "headers", "response"] as const).map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn("-mb-px h-9 border-b-2 text-sm capitalize", tab === t ? "border-foreground font-medium" : "border-transparent text-muted-foreground")}>{t}</button>)}
          </div>
          <div className="p-3">
            {tab === "payload" && <JsonExplorer data={cur.payload} rootLabel="Payload" defaultExpandDepth={2} className="border-0" />}
            {tab === "headers" && <dl className="grid gap-1.5 font-mono text-[13px]">{Object.entries(cur.requestHeaders).map(([k, v]) => <div key={k} className="flex gap-3"><dt className="w-44 shrink-0 text-muted-foreground">{k}</dt><dd className="min-w-0 break-all">{v}</dd></div>)}</dl>}
            {tab === "response" && <pre className="max-h-72 overflow-auto rounded-lg border bg-muted/40 p-3 font-mono text-[13px] whitespace-pre-wrap">{cur.response ?? (cur.status === 0 ? "No response. The endpoint did not answer in time." : "(empty body)")}</pre>}
          </div>
        </div>
      ) : <div className="grid place-items-center p-10 text-sm text-muted-foreground">Select a delivery.</div>}
    </div>
  );
}
export { WebhookViewer, type Delivery };
