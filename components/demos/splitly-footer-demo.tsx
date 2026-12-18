"use client";

import { SplitlyFooter } from "@/registry/odiaui/splitly/splitly-footer";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function SplitlyFooterDemo() {
  return (
    <ScaledStagePreview>
      <div className="splitly-surface">
        <SplitlyFooter />
      </div>
    </ScaledStagePreview>
  );
}
