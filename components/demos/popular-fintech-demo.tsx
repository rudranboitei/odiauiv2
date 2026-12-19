"use client";

import { Popular } from "@/registry/odiaui/blocks/popular-fintech/popular";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function PopularFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-white">
        <Popular />
      </div>
    </ScaledStagePreview>
  );
}
