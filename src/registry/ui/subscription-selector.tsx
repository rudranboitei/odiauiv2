"use client";
import * as React from "react";
import { Check, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type Plan = {
  id: string;
  name: string;
  description?: string;
  /** Price per seat per month when billed monthly. */
  monthly: number;
  /** Price per seat per month when billed yearly. */
  yearly: number;
  features: string[];
  popular?: boolean;
  /** Seat limits for this plan. */
  minSeats?: number;
  maxSeats?: number;
};

type SubscriptionSelectorProps = {
  plans: Plan[];
  currency?: string;
  defaultPlan?: string;
  defaultInterval?: "monthly" | "yearly";
  defaultSeats?: number;
  onSubscribe?: (choice: { planId: string; interval: "monthly" | "yearly"; seats: number; total: number }) => void;
  className?: string;
};

function SubscriptionSelector({ plans, currency = "USD", defaultPlan, defaultInterval = "yearly", defaultSeats = 1, onSubscribe, className }: SubscriptionSelectorProps) {
  const money = React.useMemo(() => new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 2 }), [currency]);
  const [planId, setPlanId] = React.useState(defaultPlan ?? plans[0].id);
  const [interval, setInterval] = React.useState(defaultInterval);
  const [seats, setSeats] = React.useState(defaultSeats);
  const plan = plans.find((p) => p.id === planId)!;
  const min = plan.minSeats ?? 1, max = plan.maxSeats ?? 500;
  const n = Math.min(max, Math.max(min, seats));
  const perSeat = interval === "yearly" ? plan.yearly : plan.monthly;
  const total = interval === "yearly" ? perSeat * 12 * n : perSeat * n;
  const saving = (plan.monthly - plan.yearly) * 12 * n;
  const best = Math.max(...plans.map((p) => Math.round((1 - p.yearly / p.monthly) * 100)));

  return (
    <div data-slot="subscription-selector" className={cn("grid w-full max-w-3xl gap-5", className)}>
      <div className="flex justify-center">
        <div role="radiogroup" aria-label="Billing interval" className="inline-flex rounded-full border p-1 text-sm font-medium">
          {(["monthly", "yearly"] as const).map((i) => (
            <button key={i} role="radio" aria-checked={interval === i} onClick={() => setInterval(i)} className={cn("flex h-8 items-center gap-2 rounded-full px-4 capitalize outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/60", interval === i ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
              {i}{i === "yearly" && <span className={cn("rounded-full px-1.5 text-[10px]", interval === i ? "bg-primary-foreground/20" : "bg-emerald-500/15 text-emerald-600")}>Save {best}%</span>}
            </button>
          ))}
        </div>
      </div>

      <div role="radiogroup" aria-label="Plan" className={cn("grid gap-3", plans.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
        {plans.map((p) => {
          const on = p.id === planId;
          return (
            <button key={p.id} role="radio" aria-checked={on} onClick={() => setPlanId(p.id)} className={cn("relative flex flex-col gap-3 rounded-2xl border p-5 text-left outline-none transition focus-visible:ring-2 focus-visible:ring-ring/60", on ? "border-primary ring-1 ring-primary" : "hover:bg-muted/40")}>
              {p.popular && <span className="absolute -top-2.5 right-4 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-medium text-primary-foreground">Popular</span>}
              <div className="flex items-center justify-between"><span className="font-semibold">{p.name}</span><span className={cn("flex size-5 items-center justify-center rounded-full border", on && "border-primary bg-primary text-primary-foreground")}>{on && <Check className="size-3" />}</span></div>
              <p><span className="text-3xl font-semibold tracking-tight tabular-nums">{money.format(interval === "yearly" ? p.yearly : p.monthly)}</span><span className="text-sm text-muted-foreground"> /seat/mo</span></p>
              {p.description && <p className="text-sm text-muted-foreground">{p.description}</p>}
              <ul className="grid gap-1.5 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />{f}</li>)}</ul>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-4">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium" id="odia-seats">Seats</span>
          <div role="group" aria-labelledby="odia-seats" className="flex items-center rounded-full border">
            <button aria-label="Fewer seats" disabled={n <= min} onClick={() => setSeats(n - 1)} className="flex size-9 items-center justify-center rounded-full hover:bg-muted disabled:opacity-30"><Minus className="size-4" /></button>
            <input aria-label="Number of seats" inputMode="numeric" value={n} onChange={(e) => { const v = parseInt(e.target.value.replace(/\D/g, ""), 10); setSeats(Number.isNaN(v) ? min : v); }} className="w-10 bg-transparent text-center text-sm font-medium tabular-nums outline-none" />
            <button aria-label="More seats" disabled={n >= max} onClick={() => setSeats(n + 1)} className="flex size-9 items-center justify-center rounded-full hover:bg-muted disabled:opacity-30"><Plus className="size-4" /></button>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-semibold tracking-tight tabular-nums" aria-live="polite">{money.format(total)}<span className="text-sm font-normal text-muted-foreground"> /{interval === "yearly" ? "year" : "month"}</span></p>
          {interval === "yearly" && saving > 0 && <p className="text-xs text-emerald-600">You save {money.format(saving)} a year</p>}
        </div>
        <button onClick={() => onSubscribe?.({ planId, interval, seats: n, total })} className="inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60 sm:w-auto">Subscribe to {plan.name}</button>
      </div>
    </div>
  );
}
export { SubscriptionSelector, type Plan };
