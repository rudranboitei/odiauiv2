"use client";
import { ScratchToReveal } from "@/components/ui/scratch-to-reveal";

export default function ScratchToRevealDemo() {
  return (
    <ScratchToReveal className="h-44 w-72">
      <div className="grid gap-1 text-center">
        <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">Your code</p>
        <p className="text-4xl font-semibold tracking-tight">SAVE25</p>
        <p className="text-sm text-muted-foreground">25% off your first order</p>
      </div>
    </ScratchToReveal>
  );
}
