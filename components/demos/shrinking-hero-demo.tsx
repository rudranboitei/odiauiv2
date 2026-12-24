"use client";

import { useEffect } from "react";
import { animate, useMotionValue } from "motion/react";
import { ShrinkingHero } from "@/registry/odiaui/blocks/shrinking-hero/shrinking-hero";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function ShrinkingHeroDemo() {
  const progress = useMotionValue(0);
  useEffect(() => {
    const controls = animate(progress, 0.6, { duration: 2, repeat: Infinity, repeatType: "reverse", repeatDelay: 1 });
    return () => controls.stop();
  }, [progress]);
  return (
    <ScaledStagePreview>
      <ShrinkingHero progress={progress} />
    </ScaledStagePreview>
  );
}
