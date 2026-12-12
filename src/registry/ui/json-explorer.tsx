"use client";
import * as React from "react";
import { Check, ChevronRight, ChevronsDownUp, ChevronsUpDown, Copy, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

const isObj = (v: Json): v is { [k: string]: Json } | Json[] => typeof v === "object" && v !== null;
const keyed = (v: Json): [string, Json][] => (Array.isArray(v) ? v.map((x, i) => [String(i), x] as [string, Json]) : Object.entries(v as object) as [string, Json][]);
const pathOf = (parent: string, key: string, parentIsArray: boolean) => (parent === "" ? (parentIsArray ? `[${key}]` : key) : parentIsArray ? `${parent}[${key}]` : `${parent}.${key}`);

function collect(v: Json, path: string, out: Set<string>) {
  if (!isObj(v)) return;
  out.add(path);
  for (const [k, c] of keyed(v)) collect(c, pathOf(path, k, Array.isArray(v)), out);
}

function matchPaths(v: Json, q: string, path: string, hits: Set<string>, ancestors: Set<string>): boolean {
  let any = false;
  if (isObj(v)) {
    for (const [k, c] of keyed(v)) {
      const p = pathOf(path, k, Array.isArray(v));
      const self = k.toLowerCase().includes(q) || (!isObj(c) && String(c).toLowerCase().includes(q));
      const child = matchPaths(c, q, p, hits, ancestors);
      if (self) hits.add(p);
      if (self || child) any = true;
    }
    if (any) ancestors.add(path);
  }
  return any;
}

const valueCls = (v: Json) => typeof v === "string" ? "text-emerald-600 dark:text-emerald-400" : typeof v === "number" ? "text-sky-600 dark:text-sky-400" : typeof v === "boolean" ? "text-violet-600 dark:text-violet-400" : "text-muted-foreground";

function Hl({ text, q }: { text: string; q: string }) {
  if (!q) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q);
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<mark className="rounded-sm bg-yellow-300/60 text-inherit">{text.slice(i, i + q.length)}</mark>{text.slice(i + q.length)}</>;
}

type JsonExplorerProps = { data: Json; rootLabel?: string; defaultExpandDepth?: number; className?: string };

function JsonExplorer({ data, rootLabel = "root", defaultExpandDepth = 1, className }: JsonExplorerProps) {
  const [open, setOpen] = React.useState<Set<string>>(() => {
    const s = new Set<string>();
    const walk = (v: Json, p: string, d: number) => { if (!isObj(v) || d > defaultExpandDepth) return; s.add(p); for (const [k, c] of keyed(v)) walk(c, pathOf(p, k, Array.isArray(v)), d + 1); };
    walk(data, "", 0);
    return s;
  });
  const [query, setQuery] = React.useState("");
  const [copied, setCopied] = React.useState<string | null>(null);
  const q = query.trim().toLowerCase();

  const { ancestors, hits } = React.useMemo(() => {
    const a = new Set<string>(), h = new Set<string>();
    if (q) matchPaths(data, q, "", h, a);
    return { ancestors: a, hits: h };
  }, [data, q]);

  const toggle = (p: string) => setOpen((s) => { const n = new Set(s); n.has(p) ? n.delete(p) : n.add(p); return n; });
  const copy = async (text: string, id: string) => { try { await navigator.clipboard.writeText(text); setCopied(id); setTimeout(() => setCopied(null), 1200); } catch {} };

  const Node = ({ k, v, path, depth, parentArr }: { k: string; v: Json; path: string; depth: number; parentArr: boolean }) => {
    const expandable = isObj(v);
    const visible = !q || hits.has(path) || ancestors.has(path);
    if (!visible) return null;
    const isOpen = expandable && (q ? ancestors.has(path) : open.has(path));
    const count = expandable ? keyed(v).length : 0;
    return (
      <li role="treeitem" aria-expanded={expandable ? isOpen : undefined} aria-level={depth + 1}>
        <div className="group flex items-center gap-1 rounded-md px-1 py-0.5 hover:bg-muted/70" style={{ paddingLeft: depth * 16 + 4 }}>
          {expandable ? (
            <button aria-label={isOpen ? "Collapse" : "Expand"} onClick={() => toggle(path)} className="flex size-4 items-center justify-center rounded text-muted-foreground"><ChevronRight className={cn("size-3.5 transition-transform", isOpen && "rotate-90")} /></button>
          ) : <span className="size-4" />}
          <button onClick={() => (expandable ? toggle(path) : copy(path, path))} title={`Copy path: ${path}`} className="font-medium text-foreground"><Hl text={parentArr ? `[${k}]` : k} q={q} /></button>
          <span className="text-muted-foreground">:</span>
          {expandable ? <span className="text-muted-foreground">{Array.isArray(v) ? `[${count}]` : `{${count}}`}{!isOpen && " …"}</span> : <span className={cn("break-all", valueCls(v))}><Hl text={typeof v === "string" ? `"${v}"` : String(v)} q={q} /></span>}
          <button aria-label={`Copy ${expandable ? "JSON" : "value"} at ${path}`} onClick={() => copy(expandable ? JSON.stringify(v, null, 2) : String(v), `v:${path}`)} className="ml-auto flex size-5 items-center justify-center rounded text-muted-foreground opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 hover:bg-background">
            {copied === `v:${path}` || copied === path ? <Check className="size-3" /> : <Copy className="size-3" />}
          </button>
        </div>
        {expandable && isOpen && <ul role="group">{keyed(v).map(([ck, cv]) => <Node key={ck} k={ck} v={cv} path={pathOf(path, ck, Array.isArray(v))} depth={depth + 1} parentArr={Array.isArray(v)} />)}</ul>}
      </li>
    );
  };

  const topArr = Array.isArray(data);
  return (
    <div data-slot="json-explorer" className={cn("w-full overflow-hidden rounded-xl border bg-card", className)}>
      <div className="flex items-center gap-2 border-b p-2">
        <label className="relative flex-1"><Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter keys and values…" aria-label="Filter JSON" className="h-8 w-full rounded-lg bg-muted/60 pr-2 pl-8 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/40" /></label>
        <button aria-label="Expand all" onClick={() => { const s = new Set<string>(); collect(data, "", s); setOpen(s); }} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted"><ChevronsUpDown className="size-4" /></button>
        <button aria-label="Collapse all" onClick={() => setOpen(new Set())} className="rounded-md p-1.5 text-muted-foreground hover:bg-muted"><ChevronsDownUp className="size-4" /></button>
      </div>
      <ul role="tree" aria-label={rootLabel} className="max-h-96 overflow-auto p-2 font-mono text-[13px] leading-6">
        {isObj(data) ? keyed(data).map(([k, v]) => <Node key={k} k={k} v={v} path={pathOf("", k, topArr)} depth={0} parentArr={topArr} />) : <li className={valueCls(data)}>{JSON.stringify(data)}</li>}
        {q && hits.size === 0 && <li className="px-2 py-4 text-center font-sans text-sm text-muted-foreground">No matches for “{query}”.</li>}
      </ul>
      <div className="border-t px-3 py-1.5 font-mono text-[11px] text-muted-foreground">{copied && !copied.startsWith("v:") ? `Copied path: ${copied}` : q ? `${hits.size} match${hits.size === 1 ? "" : "es"}` : "Click a key to copy its path"}</div>
    </div>
  );
}
export { JsonExplorer, type Json };
