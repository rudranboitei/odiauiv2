"use client";
import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";

// Side sheet built on Base UI, kept in this file so the component has no other registry dependency.
const Sheet = BaseDialog.Root;
const SheetTrigger = BaseDialog.Trigger;
const SheetClose = BaseDialog.Close;
function SheetContent({ className, children }: { side?: "right"; className?: string; children: React.ReactNode }) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
      <BaseDialog.Popup className={cn("fixed inset-y-0 right-0 z-50 flex h-full max-w-[92vw] flex-col border-l bg-background shadow-xl outline-none transition-transform duration-300 data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full", className)}>{children}</BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}
const SheetTitle = ({ children }: { children: React.ReactNode }) => <BaseDialog.Title className="text-lg font-semibold tracking-tight">{children}</BaseDialog.Title>;
const SheetDescription = ({ children, className }: { children: React.ReactNode; className?: string }) => <BaseDialog.Description className={cn("text-sm text-muted-foreground", className)}>{children}</BaseDialog.Description>;

type CartItem = { id: string; name: string; variant?: string; price: number; qty: number; /** CSS color or gradient used as the thumbnail. */ color?: string };
type PromoCode = { type: "percent" | "fixed"; value: number };

type AdvancedCartDrawerProps = {
  items: CartItem[];
  onQuantityChange: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onCheckout?: () => void;
  currency?: string;
  /** Subtotal at which shipping becomes free. Omit to hide the goal bar. */
  freeShippingAt?: number;
  shippingFee?: number;
  /** Codes the shopper can enter. Validate on your server in production. */
  promoCodes?: Record<string, PromoCode>;
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The button that opens the drawer. */
  trigger?: React.ReactElement;
};

function AdvancedCartDrawer({ items, onQuantityChange, onRemove, onCheckout, currency = "USD", freeShippingAt, shippingFee = 6, promoCodes = {}, open, onOpenChange, trigger }: AdvancedCartDrawerProps) {
  const money = React.useMemo(() => new Intl.NumberFormat("en-US", { style: "currency", currency }), [currency]);
  const [code, setCode] = React.useState("");
  const [applied, setApplied] = React.useState<{ code: string; promo: PromoCode } | null>(null);
  const [promoError, setPromoError] = React.useState("");

  const count = items.reduce((a, i) => a + i.qty, 0);
  const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0);
  const discount = applied ? Math.min(subtotal, applied.promo.type === "percent" ? subtotal * (applied.promo.value / 100) : applied.promo.value) : 0;
  const after = subtotal - discount;
  const free = freeShippingAt != null && after >= freeShippingAt;
  const shipping = items.length === 0 ? 0 : free ? 0 : shippingFee;
  const total = after + shipping;
  const goal = freeShippingAt ? Math.min(1, after / freeShippingAt) : 0;

  const apply = () => {
    const key = code.trim().toUpperCase();
    if (!key) return;
    const promo = promoCodes[key];
    if (!promo) { setPromoError("That code isn't valid."); return; }
    setApplied({ code: key, promo }); setPromoError(""); setCode("");
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger render={trigger ?? <button />} {...(trigger ? {} : { className: "relative inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium hover:bg-muted" })}>
        {trigger ? undefined : <><ShoppingBag className="size-4" />Cart{count > 0 && <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[11px] text-primary-foreground">{count}</span>}</>}
      </SheetTrigger>
      <SheetContent side="right" className="w-[26rem] gap-0 p-0">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div><SheetTitle>Your cart <span className="font-normal text-muted-foreground">({count})</span></SheetTitle><SheetDescription className="sr-only">Review items, apply a code and check out.</SheetDescription></div>
          <SheetClose aria-label="Close cart" className="rounded-full p-1.5 hover:bg-muted"><X className="size-4" /></SheetClose>
        </div>

        {freeShippingAt != null && items.length > 0 && (
          <div className="border-b px-5 py-3">
            <p className="flex items-center gap-2 text-sm" aria-live="polite"><Truck className="size-4" />{free ? <b>You&apos;ve got free shipping!</b> : <>Add <b>{money.format(freeShippingAt - after)}</b> for free shipping</>}</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn("h-full rounded-full transition-all duration-500", free ? "bg-emerald-500" : "bg-primary")} style={{ width: `${goal * 100}%` }} /></div>
          </div>
        )}

        <div className="min-h-0 flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="grid h-full place-items-center gap-2 p-10 text-center"><ShoppingBag className="size-8 text-muted-foreground" /><p className="font-medium">Your cart is empty</p><SheetClose className="text-sm underline underline-offset-4">Keep shopping</SheetClose></div>
          ) : (
            <ul className="divide-y">
              <AnimatePresence initial={false}>
                {items.map((it) => (
                  <motion.li key={it.id} layout exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="flex gap-3 overflow-hidden px-5 py-4">
                    <div className="size-16 shrink-0 rounded-lg border" style={{ background: it.color ?? "var(--muted)" }} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2"><div className="min-w-0"><p className="truncate text-sm font-medium">{it.name}</p>{it.variant && <p className="text-xs text-muted-foreground">{it.variant}</p>}</div><p className="text-sm tabular-nums">{money.format(it.price * it.qty)}</p></div>
                      <div className="mt-2 flex items-center justify-between">
                        <div role="group" aria-label={`Quantity of ${it.name}`} className="flex items-center rounded-full border">
                          <button aria-label="Decrease quantity" onClick={() => (it.qty <= 1 ? onRemove(it.id) : onQuantityChange(it.id, it.qty - 1))} className="flex size-7 items-center justify-center rounded-full hover:bg-muted"><Minus className="size-3.5" /></button>
                          <span className="w-7 text-center text-sm tabular-nums" aria-live="polite">{it.qty}</span>
                          <button aria-label="Increase quantity" onClick={() => onQuantityChange(it.id, it.qty + 1)} className="flex size-7 items-center justify-center rounded-full hover:bg-muted"><Plus className="size-3.5" /></button>
                        </div>
                        <button aria-label={`Remove ${it.name}`} onClick={() => onRemove(it.id)} className="rounded-full p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive"><Trash2 className="size-4" /></button>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="grid gap-3 border-t px-5 py-4">
            {applied ? (
              <div className="flex items-center justify-between rounded-lg border border-emerald-500/40 bg-emerald-500/5 px-3 py-2 text-sm"><span className="flex items-center gap-2 font-medium text-emerald-700 dark:text-emerald-400"><Tag className="size-4" />{applied.code} applied</span><button onClick={() => setApplied(null)} className="text-xs underline">Remove</button></div>
            ) : (
              <div>
                <form onSubmit={(e) => { e.preventDefault(); apply(); }} className="flex gap-2">
                  <input value={code} onChange={(e) => { setCode(e.target.value); setPromoError(""); }} aria-label="Promo code" aria-invalid={!!promoError} placeholder="Promo code" className="h-10 min-w-0 flex-1 rounded-lg border bg-background px-3 text-sm uppercase outline-none placeholder:normal-case focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 aria-invalid:border-destructive" />
                  <button type="submit" className="h-10 rounded-lg border px-4 text-sm font-medium hover:bg-muted">Apply</button>
                </form>
                {promoError && <p role="alert" className="mt-1.5 text-xs text-destructive">{promoError}</p>}
              </div>
            )}
            <dl className="grid gap-1 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="tabular-nums">{money.format(subtotal)}</dd></div>
              {discount > 0 && <div className="flex justify-between text-emerald-600"><dt>Discount</dt><dd className="tabular-nums">−{money.format(discount)}</dd></div>}
              <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd className="tabular-nums">{shipping === 0 ? "Free" : money.format(shipping)}</dd></div>
              <div className="mt-1 flex justify-between border-t pt-2 text-base font-semibold"><dt>Total</dt><dd className="tabular-nums">{money.format(total)}</dd></div>
            </dl>
            <button onClick={onCheckout} className="inline-flex h-12 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60">Checkout · {money.format(total)}</button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
export { AdvancedCartDrawer, type CartItem };
