"use client";

import { Hero } from "@/registry/odiaui/blocks/hero-fintech/hero";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function HeroFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-white">
        <Hero />
      </div>
    </ScaledStagePreview>
  );
}
