"use client";

import { ArrowDown, ArrowUp, Contrast, Orbit, RotateCcw, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useId, useState } from "react";
import { GravityPlay, type GravityVariant } from "@/registry/odiaui/components/gravity-play/GravityPlay";

const OPTIONS = [
  { value: "gravity", label: "Gravity", Icon: ArrowDown },
  { value: "flip", label: "Flip gravity", Icon: ArrowUp },
  { value: "zero", label: "Zero gravity", Icon: Orbit },
  { value: "bouncy", label: "Bouncy", Icon: Zap },
] as const;

const button = "relative grid size-10 cursor-pointer place-items-center rounded-full";

function GravityPlayStage({ full = false }: { full?: boolean }) {
  const [variant, setVariant] = useState<GravityVariant>("gravity");
  const [mono, setMono] = useState(false);
  const [run, setRun] = useState(0);
  const pillId = useId();

  return (
    <div
      className={
        full
          ? "relative h-dvh w-full bg-neutral-100 dark:bg-neutral-950"
          : "relative h-[420px] w-full max-w-[640px] overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-950 [[data-catalog-card]_&]:h-full [[data-catalog-card]_&]:max-w-full"
      }
    >
      <GravityPlay key={run} variant={variant} tone={mono ? "mono" : "color"} />
      <nav aria-label="Demo controls" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-white p-1.5 text-neutral-950 dark:bg-neutral-800 dark:text-white">
        {OPTIONS.map(({ value, label, Icon }) => (
          <button key={value} type="button" aria-label={label} title={label} aria-pressed={variant === value} onClick={() => setVariant(value)} className={button}>
            {variant === value && (
              <motion.span layoutId={`gravity-pill-${pillId}`} className="absolute inset-0 rounded-full bg-neutral-950 dark:bg-white" />
            )}
            <Icon className={`relative size-5 ${variant === value ? "text-white dark:text-neutral-950" : ""}`} />
          </button>
        ))}
        <button type="button" aria-label="Monochrome" title="Monochrome" aria-pressed={mono} onClick={() => setMono(!mono)} className={button}>
          <Contrast className="size-5" />
        </button>
        <button type="button" aria-label="Reset" title="Reset" onClick={() => setRun(run + 1)} className={button}>
          <RotateCcw className="size-5" />
        </button>
      </nav>
    </div>
  );
}

export function GravityPlayDemo() {
  return <GravityPlayStage />;
}

export function GravityPlayFullPreview() {
  return <GravityPlayStage full />;
}
