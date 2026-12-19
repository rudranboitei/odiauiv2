"use client";

import { Footer } from "@/registry/odiaui/blocks/footer-fintech/footer";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function FooterFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-[#0f1a0b]">
        <Footer />
      </div>
    </ScaledStagePreview>
  );
}
