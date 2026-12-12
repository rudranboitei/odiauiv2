"use client";
import { ProductConfigurator } from "@/components/ui/product-configurator";

export default function ProductConfiguratorDemo() {
  return (
    <ProductConfigurator
      name="Aero Water Bottle"
      description="Double-wall steel, keeps drinks cold for 24 hours."
      basePrice={32}
      groups={[
        { id: "color", label: "Colour", options: [
          { value: "ink", label: "Ink", color: "#18181b" },
          { value: "sand", label: "Sand", color: "#d6b98c" },
          { value: "sky", label: "Sky", color: "#38bdf8" },
          { value: "rose", label: "Rose", color: "#fb7185", unavailable: (s) => s.size === "1l" },
        ] },
        { id: "size", label: "Size", options: [
          { value: "500", label: "500 ml" },
          { value: "750", label: "750 ml", priceDelta: 4 },
          { value: "1l", label: "1 L", priceDelta: 8 },
        ] },
        { id: "lid", label: "Lid", options: [{ value: "screw", label: "Screw" }, { value: "straw", label: "Straw lid", priceDelta: 6 }] },
      ]}
    />
  );
}
