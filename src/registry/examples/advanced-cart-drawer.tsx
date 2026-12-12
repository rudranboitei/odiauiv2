"use client";
import * as React from "react";
import { AdvancedCartDrawer, type CartItem } from "@/components/ui/advanced-cart-drawer";

export default function AdvancedCartDrawerDemo() {
  const [items, setItems] = React.useState<CartItem[]>([
    { id: "1", name: "Aero Water Bottle", variant: "Sky · 750 ml", price: 36, qty: 1, color: "linear-gradient(135deg,#bae6fd,#38bdf8)" },
    { id: "2", name: "Cedar Candle", variant: "Large", price: 28, qty: 2, color: "linear-gradient(135deg,#d6d3d1,#78716c)" },
  ]);
  return (
    <div className="grid justify-items-center gap-3">
      <AdvancedCartDrawer
        items={items}
        freeShippingAt={100}
        shippingFee={8}
        promoCodes={{ SAVE10: { type: "percent", value: 10 }, TAKE5: { type: "fixed", value: 5 } }}
        onQuantityChange={(id, qty) => setItems((x) => x.map((i) => (i.id === id ? { ...i, qty } : i)))}
        onRemove={(id) => setItems((x) => x.filter((i) => i.id !== id))}
        onCheckout={() => alert("Checkout!")}
      />
      <p className="text-xs text-muted-foreground">Try the code <code className="font-mono">SAVE10</code>.</p>
    </div>
  );
}
