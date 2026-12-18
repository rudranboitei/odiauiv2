"use client";

import { SplitlyInsideApp } from "@/registry/odiaui/splitly/splitly-inside-app";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function SplitlyInsideAppDemo() {
  return (
    <ScaledStagePreview>
      <div className="splitly-surface">
        <SplitlyInsideApp />
      </div>
    </ScaledStagePreview>
  );
}
