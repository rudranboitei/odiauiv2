"use client";

import { SplitlyFeatures } from "@/registry/odiaui/splitly/splitly-features";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function SplitlyFeaturesDemo() {
  return (
    <ScaledStagePreview>
      <div className="splitly-surface">
        <SplitlyFeatures />
      </div>
    </ScaledStagePreview>
  );
}
