"use client";
import * as React from "react";
import { Search as SearchIcon } from "lucide-react";
import { Dialog as D } from "@base-ui/react/dialog";
import { Kbd } from "@/components/site-ui/kbd";

type Entry = { name: string; title: string; description: string; category: string; href: string };

export function Search({ entries }: { entries: Entry[] }) {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = React.useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = s ? entries.filter((e) => `${e.title} ${e.description} ${e.category}`.toLowerCase().includes(s)) : entries;
    return list.slice(0, 30);
  }, [q, entries]);

  const go = (e: Entry | undefined) => { if (e) { setOpen(false); window.location.href = e.href; } };

  return (
    <D.Root open={open} onOpenChange={(o) => { setOpen(o); if (!o) { setQ(""); setActive(0); } }}>
      <D.Trigger aria-label="Search" className="rounded-full p-2 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60">
        <SearchIcon className="size-[18px]" />
      </D.Trigger>
      <D.Portal>
        <D.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <D.Popup className="fixed top-[15vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-2xl border bg-background shadow-2xl outline-none">
          <D.Title className="sr-only">Search</D.Title>
          <div className="flex items-center gap-3 border-b px-4">
            <SearchIcon className="size-4 text-muted-foreground" />
            <input
              autoFocus
              value={q}
              placeholder="Search components…"
              onChange={(e) => { setQ(e.target.value); setActive(0); }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
                if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
                if (e.key === "Enter") go(results[active]);
              }}
              className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <Kbd>esc</Kbd>
          </div>
          <ul role="listbox" className="max-h-80 overflow-y-auto p-1.5">
            {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted-foreground">No results.</li>}
            {results.map((r, i) => (
              <li key={r.name} role="option" aria-selected={i === active}>
                <a href={r.href} onMouseEnter={() => setActive(i)} className={`flex items-center justify-between gap-4 rounded-lg px-3 py-2 text-sm ${i === active ? "bg-muted" : ""}`}>
                  <span><span className="font-medium">{r.title}</span> <span className="text-muted-foreground">{r.description}</span></span>
                  <span className="shrink-0 font-mono text-[11px] text-muted-foreground uppercase">{r.category}</span>
                </a>
              </li>
            ))}
          </ul>
        </D.Popup>
      </D.Portal>
    </D.Root>
  );
}
