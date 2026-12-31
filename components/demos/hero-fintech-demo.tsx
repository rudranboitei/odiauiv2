"use client";

import { Hero } from "@/registry/odiaui/blocks/hero-fintech/hero";
import { SiteHeader } from "@/registry/odiaui/blocks/hero-fintech/site-header";
import { ScaledStagePreview } from "./scaled-stage-preview";

export function HeroFintechDemo() {
  return (
    <ScaledStagePreview>
      <div className="fintech-surface bg-white">
        <SiteHeader />
        <Hero />
      </div>
    </ScaledStagePreview>
  );
}
