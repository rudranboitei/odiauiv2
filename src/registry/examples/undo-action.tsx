"use client";
import * as React from "react";
import { Trash2 } from "lucide-react";
import { UndoProvider, useUndo } from "@/components/ui/undo-action";

type Invoice = { id: string; name: string; amount: string };
const seed: Invoice[] = [
  { id: "a", name: "INV-1042 · Acme Inc", amount: "$1,200" },
  { id: "b", name: "INV-1043 · Globex", amount: "$860" },
  { id: "c", name: "INV-1044 · Initech", amount: "$2,430" },
];

function List() {
  const undo = useUndo();
  const [rows, setRows] = React.useState(seed);
  const remove = (inv: Invoice, index: number) => {
    setRows((r) => r.filter((x) => x.id !== inv.id)); // optimistic
    undo({
      label: `${inv.name.split(" · ")[0]} deleted`,
      onUndo: () => setRows((r) => { const n = r.slice(); n.splice(index, 0, inv); return n; }),
      onCommit: () => { /* call your API here */ },
    });
  };
  return (
    <div className="grid w-full max-w-sm gap-2">
      {rows.map((r, i) => (
        <div key={r.id} className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm">
          <span className="truncate">{r.name}</span>
          <span className="flex items-center gap-3"><span className="tabular-nums text-muted-foreground">{r.amount}</span>
            <button aria-label={`Delete ${r.name}`} onClick={() => remove(r, i)} className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive"><Trash2 className="size-4" /></button></span>
        </div>
      ))}
      {rows.length === 0 && <button onClick={() => setRows(seed)} className="rounded-xl border border-dashed py-6 text-sm text-muted-foreground">Reset</button>}
      <p className="text-center text-xs text-muted-foreground">Delete a row, then press Undo (or Cmd/Ctrl+Z).</p>
    </div>
  );
}

export default function UndoActionDemo() {
  return <UndoProvider><List /></UndoProvider>;
}
