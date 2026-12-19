"use client";

import { Pricing } from "@/registry/odiaui/blocks/pricing-fintech/pricing";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function PricingFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-white">
        <Pricing />
      </div>
    </ScaledStagePreview>
  );
}
