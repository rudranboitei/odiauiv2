"use client";

import { Features } from "@/registry/odiaui/blocks/features-fintech/features";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function FeaturesFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-white">
        <Features />
      </div>
    </ScaledStagePreview>
  );
}
