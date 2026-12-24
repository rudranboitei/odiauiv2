"use client";

import { PortfolioHero } from "@/registry/odiaui/blocks/portfolio-hero/portfolio-hero";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function PortfolioHeroDemo() {
  return (
    <ScaledStagePreview>
      <PortfolioHero />
    </ScaledStagePreview>
  );
}
