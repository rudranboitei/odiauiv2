"use client";
import * as React from "react";
import { Check, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string; /** CSS color, makes this a swatch. */ color?: string; /** Added to the base price. */ priceDelta?: number; /** Return true to grey this option out for the current selection. */ unavailable?: (selection: Selection) => boolean };
type OptionGroup = { id: string; label: string; options: Option[] };
type Selection = Record<string, string>;

type ProductConfiguratorProps = {
  name: string;
  description?: string;
  basePrice: number;
  currency?: string;
  groups: OptionGroup[];
  /** Custom preview. Receives the current selection and the chosen swatch color (if any). */
  renderPreview?: (selection: Selection, color?: string) => React.ReactNode;
  onAddToCart?: (selection: Selection, total: number) => void;
  className?: string;
};

function ProductConfigurator({ name, description, basePrice, currency = "USD", groups, renderPreview, onAddToCart, className }: ProductConfiguratorProps) {
  const money = React.useMemo(() => new Intl.NumberFormat("en-US", { style: "currency", currency }), [currency]);
  const [sel, setSel] = React.useState<Selection>(() => Object.fromEntries(groups.map((g) => [g.id, (g.options.find((o) => !o.unavailable?.({})) ?? g.options[0]).value])));
  const [added, setAdded] = React.useState(false);

  const choose = (gid: string, value: string) => {
    setSel((s) => {
      const next = { ...s, [gid]: value };
      // If this choice makes another group's pick unavailable, move it to the first available option.
      for (const g of groups) { const cur = g.options.find((o) => o.value === next[g.id]); if (cur?.unavailable?.(next)) next[g.id] = (g.options.find((o) => !o.unavailable?.(next)) ?? cur).value; }
      return next;
    });
  };

  const total = basePrice + groups.reduce((a, g) => a + (g.options.find((o) => o.value === sel[g.id])?.priceDelta ?? 0), 0);
  const color = groups.flatMap((g) => g.options).find((o) => o.color && Object.values(sel).includes(o.value))?.color;

  return (
    <div data-slot="product-configurator" className={cn("grid w-full max-w-3xl overflow-hidden rounded-2xl border bg-card md:grid-cols-2", className)}>
      <div className="grid min-h-64 place-items-center bg-muted/50 p-8">
        {renderPreview ? renderPreview(sel, color) : (
          <div className="relative aspect-square w-full max-w-60 rounded-[28%] shadow-xl transition-colors duration-500" style={{ background: `linear-gradient(145deg, ${color ?? "#a1a1aa"}, color-mix(in oklab, ${color ?? "#a1a1aa"} 70%, black))` }}>
            <span aria-hidden className="absolute inset-x-[18%] top-[14%] h-[14%] rounded-full bg-white/25" />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-5 p-6">
        <div><h3 className="text-xl font-semibold tracking-tight">{name}</h3>{description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}</div>
        {groups.map((g) => {
          const current = g.options.find((o) => o.value === sel[g.id]);
          return (
            <fieldset key={g.id} className="grid gap-2.5">
              <legend className="flex w-full items-center justify-between text-sm"><span className="font-medium">{g.label}</span><span className="text-muted-foreground">{current?.label}</span></legend>
              <div role="radiogroup" aria-label={g.label} className="flex flex-wrap gap-2">
                {g.options.map((o) => {
                  const on = sel[g.id] === o.value, off = !!o.unavailable?.(sel);
                  return o.color ? (
                    <button key={o.value} role="radio" aria-checked={on} aria-label={`${o.label}${off ? " (unavailable)" : ""}`} disabled={off} onClick={() => choose(g.id, o.value)} className={cn("relative size-9 rounded-full border-2 border-transparent outline-none ring-offset-2 ring-offset-card transition focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30", on && "ring-2 ring-foreground")} style={{ background: o.color }}>
                      {on && <Check className="absolute inset-0 m-auto size-4 text-white mix-blend-difference" />}
                      {off && <span aria-hidden className="absolute inset-0 m-auto h-px w-full rotate-45 bg-foreground" />}
                    </button>
                  ) : (
                    <button key={o.value} role="radio" aria-checked={on} disabled={off} onClick={() => choose(g.id, o.value)} className={cn("h-9 rounded-full border px-4 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/60 disabled:line-through disabled:opacity-40", on ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted")}>
                      {o.label}{o.priceDelta ? <span className={cn("ml-1.5 text-xs", on ? "opacity-70" : "text-muted-foreground")}>+{money.format(o.priceDelta)}</span> : null}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          );
        })}
        <div className="mt-auto flex items-center justify-between gap-3 border-t pt-4">
          <p className="text-2xl font-semibold tracking-tight tabular-nums" aria-live="polite">{money.format(total)}</p>
          <button onClick={() => { onAddToCart?.(sel, total); setAdded(true); setTimeout(() => setAdded(false), 1600); }} className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60">
            {added ? <><Check className="size-4" />Added</> : <><ShoppingBag className="size-4" />Add to cart</>}
          </button>
        </div>
      </div>
    </div>
  );
}
export { ProductConfigurator, type OptionGroup, type Selection };
