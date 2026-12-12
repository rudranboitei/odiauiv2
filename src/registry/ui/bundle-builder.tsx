"use client";
import * as React from "react";
import { Check, Gift, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type BundleProduct = { id: string; name: string; price: number; /** Any CSS color or gradient for the tile. */ color?: string };
type Tier = { /** Items needed. */ count: number; /** Percent off the whole bundle. */ percent: number };

type BundleBuilderProps = {
  products: BundleProduct[];
  tiers: Tier[];
  currency?: string;
  onAddBundle?: (items: BundleProduct[], total: number) => void;
  className?: string;
};

function BundleBuilder({ products, tiers, currency = "USD", onAddBundle, className }: BundleBuilderProps) {
  const money = React.useMemo(() => new Intl.NumberFormat("en-US", { style: "currency", currency }), [currency]);
  const sorted = React.useMemo(() => [...tiers].sort((a, b) => a.count - b.count), [tiers]);
  const max = sorted.at(-1)?.count ?? products.length;
  const [picked, setPicked] = React.useState<string[]>([]);

  const items = picked.map((id) => products.find((p) => p.id === id)!).filter(Boolean);
  const subtotal = items.reduce((a, p) => a + p.price, 0);
  const tier = [...sorted].reverse().find((t) => items.length >= t.count);
  const next = sorted.find((t) => items.length < t.count);
  const discount = tier ? subtotal * (tier.percent / 100) : 0;
  const total = subtotal - discount;

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= max ? p : [...p, id]));

  return (
    <div data-slot="bundle-builder" className={cn("w-full max-w-3xl rounded-2xl border bg-card", className)}>
      <div className="border-b p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">Build your bundle</h3>
          <span className="font-mono text-xs text-muted-foreground">{items.length}/{max} picked</span>
        </div>
        <div className="relative mx-3 mt-5 h-2 rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={items.length}>
          <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${(items.length / max) * 100}%` }} />
          {sorted.map((t) => (
            <div key={t.count} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${(t.count / max) * 100}%` }}>
              <span className={cn("flex size-5 items-center justify-center rounded-full border-2 bg-background text-[10px]", items.length >= t.count ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground")}>{items.length >= t.count ? <Check className="size-3" /> : <Gift className="size-3" />}</span>
              <span className="absolute top-6 left-1/2 -translate-x-1/2 text-[11px] font-medium whitespace-nowrap">{t.percent}% off</span>
            </div>
          ))}
        </div>
        <p className="mt-9 text-sm text-muted-foreground" aria-live="polite">{next ? <>Add <b className="text-foreground">{next.count - items.length} more</b> to unlock <b className="text-foreground">{next.percent}% off</b>.</> : tier ? <>You unlocked the best deal: <b className="text-foreground">{tier.percent}% off</b>.</> : "Pick items to start saving."}</p>
      </div>

      <ul className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => {
          const on = picked.includes(p.id), blocked = !on && picked.length >= max;
          return (
            <li key={p.id}>
              <button aria-pressed={on} disabled={blocked} onClick={() => toggle(p.id)} className={cn("group w-full overflow-hidden rounded-xl border text-left outline-none transition focus-visible:ring-2 focus-visible:ring-ring/60 disabled:opacity-40", on && "border-primary ring-1 ring-primary")}>
                <div className="relative grid aspect-[4/3] place-items-center" style={{ background: p.color ?? "var(--muted)" }}>
                  <span className={cn("absolute top-2 right-2 flex size-6 items-center justify-center rounded-full border bg-background transition-transform", on ? "scale-100 border-primary bg-primary text-primary-foreground" : "scale-90")}>{on ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}</span>
                </div>
                <div className="flex items-center justify-between gap-2 p-3 text-sm"><span className="truncate font-medium">{p.name}</span><span className="tabular-nums text-muted-foreground">{money.format(p.price)}</span></div>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t p-5">
        <dl className="grid gap-0.5 text-sm">
          <div className="flex gap-3"><dt className="w-20 text-muted-foreground">Subtotal</dt><dd className="tabular-nums">{money.format(subtotal)}</dd></div>
          {discount > 0 && <div className="flex gap-3 text-emerald-600"><dt className="w-20">Bundle deal</dt><dd className="tabular-nums">−{money.format(discount)}</dd></div>}
          <div className="flex gap-3 text-base font-semibold"><dt className="w-20">Total</dt><dd className="tabular-nums">{money.format(total)}</dd></div>
        </dl>
        <button disabled={items.length === 0} onClick={() => onAddBundle?.(items, total)} className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:opacity-40">Add bundle to cart</button>
      </div>
    </div>
  );
}
export { BundleBuilder, type BundleProduct, type Tier };
