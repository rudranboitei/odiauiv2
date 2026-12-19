"use client";

import { Cta } from "@/registry/odiaui/blocks/cta-fintech/cta";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function CtaFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-[#a3bc82]">
        <Cta />
      </div>
    </ScaledStagePreview>
  );
}
