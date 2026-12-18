"use client";

import { MotionConfig } from "motion/react";
import { SplitlyHero } from "../../blocks/splitly-hero/splitly-hero";
import { SplitlyHowItWorks } from "../../blocks/splitly-how-it-works/splitly-how-it-works";
import { SplitlyFeatures } from "../../blocks/splitly-features/splitly-features";
import { SplitlyInsideApp } from "../../blocks/splitly-inside-app/splitly-inside-app";
import { SplitlyFaq } from "../../blocks/splitly-faq/splitly-faq";
import { SplitlyFooter } from "../../blocks/splitly-footer/splitly-footer";

export function SplitlyLandingTemplate() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh scroll-smooth bg-white text-[#121211]">
        <main>
          <SplitlyHero />
          <SplitlyHowItWorks />
          <SplitlyFeatures />
          <SplitlyInsideApp />
          <SplitlyFaq />
        </main>
        <SplitlyFooter />
      </div>
    </MotionConfig>
  );
}

export default SplitlyLandingTemplate;
