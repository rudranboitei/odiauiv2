"use client";
import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowLeft, ChevronRight, CornerDownLeft, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type Command = {
  id: string;
  label: string;
  group?: string;
  icon?: React.ReactNode;
  /** Keys shown on the right, e.g. ["⌘", "N"]. Display only. */
  shortcut?: string[];
  keywords?: string[];
  /** Runs when chosen. The menu closes afterwards. */
  onSelect?: () => void;
  /** Makes this a folder: choosing it opens a nested page. */
  children?: Command[];
};

type CommandMenuProProps = {
  commands: Command[];
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Hotkey letter used with Cmd/Ctrl. Set to null to disable. */
  hotkey?: string | null;
  placeholder?: string;
  /** localStorage key to remember recently used commands. Omit to disable recents. */
  recentsKey?: string;
  /** Render a default trigger button. */
  trigger?: React.ReactNode;
};

/** Subsequence fuzzy match. Higher is better; -1 means no match. */
function score(text: string, q: string): { s: number; idx: number[] } {
  const t = text.toLowerCase();
  const idx: number[] = [];
  let ti = 0, s = 0, run = 0;
  for (const ch of q) {
    const f = t.indexOf(ch, ti);
    if (f < 0) return { s: -1, idx: [] };
    run = f === ti ? run + 1 : 0;
    s += 1 + run * 2 + (f === 0 || t[f - 1] === " " ? 3 : 0);
    idx.push(f); ti = f + 1;
  }
  return { s: s - (t.length - q.length) * 0.05, idx };
}

function Hl({ text, idx }: { text: string; idx: number[] }) {
  if (!idx.length) return <>{text}</>;
  const set = new Set(idx);
  return <>{[...text].map((c, i) => (set.has(i) ? <b key={i} className="font-semibold text-foreground underline decoration-foreground/30 underline-offset-2">{c}</b> : <span key={i}>{c}</span>))}</>;
}

function CommandMenuPro({ commands, open: openProp, onOpenChange, hotkey = "k", placeholder = "Type a command or search…", recentsKey, trigger }: CommandMenuProProps) {
  const [openState, setOpenState] = React.useState(false);
  const open = openProp ?? openState;
  const setOpen = (o: boolean) => { setOpenState(o); onOpenChange?.(o); };
  const [stack, setStack] = React.useState<Command[]>([]);
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const [recents, setRecents] = React.useState<string[]>([]);
  const listRef = React.useRef<HTMLUListElement>(null);

  React.useEffect(() => {
    if (!recentsKey) return;
    try { setRecents(JSON.parse(localStorage.getItem(recentsKey) ?? "[]")); } catch {}
  }, [recentsKey]);

  React.useEffect(() => {
    if (!hotkey) return;
    const on = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === hotkey) { e.preventDefault(); setOpen(!open); } };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  });

  const page = stack.at(-1)?.children ?? commands;
  const all = React.useMemo(() => {
    const out: Command[] = [];
    const walk = (cs: Command[]) => cs.forEach((c) => { out.push(c); if (c.children) walk(c.children); });
    walk(commands);
    return out;
  }, [commands]);

  const rows = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      const rec = !stack.length && recents.length ? recents.map((id) => all.find((c) => c.id === id)).filter((c): c is Command => !!c && !c.children).map((c) => ({ c, group: "Recent", idx: [] as number[] })) : [];
      return [...rec, ...page.map((c) => ({ c, group: c.group ?? "Commands", idx: [] as number[] }))];
    }
    const pool = stack.length ? page : all;
    return pool
      .map((c) => { const a = score(c.label, q), b = c.keywords?.map((k) => score(k, q).s).reduce((m, x) => Math.max(m, x), -1) ?? -1; return { c, s: a.s >= 0 ? a.s + 5 : b, idx: a.idx }; })
      .filter((x) => x.s >= 0).sort((x, y) => y.s - x.s).map((x) => ({ c: x.c, group: "Results", idx: x.idx }));
  }, [query, page, all, stack.length, recents]);

  React.useEffect(() => setActive(0), [query, stack.length]);
  React.useEffect(() => { listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" }); }, [active]);

  const reset = () => { setStack([]); setQuery(""); setActive(0); };
  const choose = (c: Command) => {
    if (c.children) { setStack((s) => [...s, c]); setQuery(""); return; }
    if (recentsKey) { const next = [c.id, ...recents.filter((x) => x !== c.id)].slice(0, 4); setRecents(next); try { localStorage.setItem(recentsKey, JSON.stringify(next)); } catch {} }
    setOpen(false);
    c.onSelect?.();
  };

  let lastGroup = "";
  return (
    <Dialog.Root open={open} onOpenChange={(o) => { setOpen(o); if (!o) reset(); }}>
      {trigger !== undefined ? <Dialog.Trigger render={trigger as React.ReactElement} /> : (
        <Dialog.Trigger className="inline-flex h-10 items-center gap-3 rounded-full border bg-background pr-2 pl-4 text-sm text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/60">
          <Search className="size-4" />Search commands…<kbd className="rounded-md border bg-muted px-1.5 font-mono text-[11px]">⌘K</kbd>
        </Dialog.Trigger>
      )}
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed top-[14vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border bg-background shadow-2xl outline-none transition-all data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0">
          <Dialog.Title className="sr-only">Command menu</Dialog.Title>
          <div className="flex items-center gap-2 border-b px-3">
            {stack.length > 0 ? (
              <button aria-label="Back" onClick={() => { setStack((s) => s.slice(0, -1)); setQuery(""); }} className="flex items-center gap-1 rounded-md px-1.5 py-1 text-xs text-muted-foreground hover:bg-muted"><ArrowLeft className="size-3.5" />{stack.at(-1)?.label}</button>
            ) : <Search className="size-4 shrink-0 text-muted-foreground" />}
            <input
              autoFocus
              role="combobox"
              aria-expanded
              aria-controls="odia-cmd-list"
              aria-activedescendant={rows[active] ? `odia-cmd-${rows[active].c.id}` : undefined}
              value={query}
              placeholder={placeholder}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % Math.max(rows.length, 1)); }
                else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a - 1 + rows.length) % Math.max(rows.length, 1)); }
                else if (e.key === "Enter") { e.preventDefault(); rows[active] && choose(rows[active].c); }
                else if (e.key === "Backspace" && !query && stack.length) setStack((s) => s.slice(0, -1));
              }}
              className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          <ul ref={listRef} id="odia-cmd-list" role="listbox" className="max-h-80 overflow-y-auto p-1.5">
            {rows.length === 0 && <li className="py-10 text-center text-sm text-muted-foreground">No results for “{query}”.</li>}
            {rows.map((r, i) => {
              const header = r.group !== lastGroup ? ((lastGroup = r.group), <li key={`g-${r.group}-${i}`} role="presentation" className="px-2.5 pt-2.5 pb-1 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">{r.group}</li>) : null;
              return (
                <React.Fragment key={`${r.group}-${r.c.id}`}>
                  {header}
                  <li id={`odia-cmd-${r.c.id}`} data-index={i} role="option" aria-selected={i === active} onMouseMove={() => setActive(i)} onClick={() => choose(r.c)}
                    className={cn("flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-sm", i === active && "bg-muted")}>
                    {r.c.icon && <span className="flex size-5 shrink-0 items-center justify-center text-muted-foreground [&>svg]:size-4">{r.c.icon}</span>}
                    <span className="min-w-0 flex-1 truncate text-muted-foreground"><Hl text={r.c.label} idx={r.idx} /></span>
                    {r.c.shortcut && <span className="flex gap-1">{r.c.shortcut.map((k) => <kbd key={k} className="rounded border bg-muted px-1.5 font-mono text-[10px]">{k}</kbd>)}</span>}
                    {r.c.children && <ChevronRight className="size-4 text-muted-foreground" />}
                  </li>
                </React.Fragment>
              );
            })}
          </ul>
          <div className="flex items-center justify-between border-t px-3 py-2 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-3"><span><kbd className="font-mono">↑↓</kbd> navigate</span><span className="inline-flex items-center gap-1"><CornerDownLeft className="size-3" />select</span></span>
            <span>{stack.length ? "⌫ back" : "esc close"}</span>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export { CommandMenuPro, type Command };
