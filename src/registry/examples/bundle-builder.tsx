"use client";
import { BundleBuilder } from "@/components/ui/bundle-builder";

const products = [
  { id: "1", name: "Citrus Soap", price: 12, color: "linear-gradient(135deg,#fde68a,#f59e0b)" },
  { id: "2", name: "Oat Shampoo", price: 18, color: "linear-gradient(135deg,#e7e5e4,#a8a29e)" },
  { id: "3", name: "Mint Toothpaste", price: 9, color: "linear-gradient(135deg,#a7f3d0,#10b981)" },
  { id: "4", name: "Rose Lotion", price: 22, color: "linear-gradient(135deg,#fecdd3,#fb7185)" },
  { id: "5", name: "Cedar Candle", price: 28, color: "linear-gradient(135deg,#d6d3d1,#78716c)" },
  { id: "6", name: "Sea Salt Scrub", price: 16, color: "linear-gradient(135deg,#bae6fd,#38bdf8)" },
];

export default function BundleBuilderDemo() {
  return <BundleBuilder products={products} tiers={[{ count: 2, percent: 10 }, { count: 4, percent: 15 }, { count: 6, percent: 25 }]} />;
}
