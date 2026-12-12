"use client";
import * as React from "react";
import { Reorder, useDragControls } from "motion/react";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

type SortableItem = { id: string; content: React.ReactNode };

type DragToReorderProps = {
  items: SortableItem[];
  onItemsChange?: (items: SortableItem[]) => void;
  className?: string;
};

function Row({ item, index, total, move }: { item: SortableItem; index: number; total: number; move: (from: number, to: number) => void }) {
  const controls = useDragControls();
  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={controls}
      whileDrag={{ scale: 1.02, boxShadow: "0 12px 32px -12px rgba(0,0,0,.35)", zIndex: 10 }}
      className="relative flex items-center gap-2 rounded-xl border bg-background px-2 py-2"
    >
      <button
        type="button"
        aria-label={`Reorder ${index + 1} of ${total}. Use arrow up and down.`}
        onPointerDown={(e) => { e.preventDefault(); controls.start(e); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp" && index > 0) { e.preventDefault(); move(index, index - 1); requestAnimationFrame(() => (e.currentTarget as HTMLElement | null)?.focus()); }
          if (e.key === "ArrowDown" && index < total - 1) { e.preventDefault(); move(index, index + 1); requestAnimationFrame(() => (e.currentTarget as HTMLElement | null)?.focus()); }
        }}
        className="flex size-8 shrink-0 cursor-grab touch-none items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/60 active:cursor-grabbing"
      >
        <GripVertical className="size-4" />
      </button>
      <div className="min-w-0 flex-1 text-sm">{item.content}</div>
    </Reorder.Item>
  );
}

function DragToReorder({ items: initial, onItemsChange, className }: DragToReorderProps) {
  const [items, setItems] = React.useState(initial);
  const [announce, setAnnounce] = React.useState("");
  const update = (next: SortableItem[]) => { setItems(next); onItemsChange?.(next); };
  const move = (from: number, to: number) => {
    const next = items.slice();
    const [m] = next.splice(from, 1);
    next.splice(to, 0, m);
    update(next);
    setAnnounce(`Moved to position ${to + 1} of ${next.length}`);
  };
  return (
    <>
      <Reorder.Group axis="y" values={items} onReorder={update} data-slot="drag-to-reorder" className={cn("grid gap-2", className)}>
        {items.map((item, i) => <Row key={item.id} item={item} index={i} total={items.length} move={move} />)}
      </Reorder.Group>
      <span className="sr-only" aria-live="polite">{announce}</span>
    </>
  );
}
export { DragToReorder, type SortableItem };
