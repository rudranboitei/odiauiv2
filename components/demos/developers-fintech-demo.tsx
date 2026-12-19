"use client";

import { Developers } from "@/registry/odiaui/blocks/developers-fintech/developers";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function DevelopersFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-white">
        <Developers />
      </div>
    </ScaledStagePreview>
  );
}
