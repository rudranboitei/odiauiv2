"use client";

import { SplitlyInsideApp } from "@/registry/odiaui/blocks/splitly-inside-app/splitly-inside-app";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function SplitlyInsideAppDemo() {
  return (
    <ScaledStagePreview>
      <SplitlyInsideApp />
    </ScaledStagePreview>
  );
}
