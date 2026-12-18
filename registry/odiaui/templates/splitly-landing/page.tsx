"use client";

import { MotionConfig } from "motion/react";
import {
  PageTransitionProvider,
  ScrollProgress,
  SmoothScroll,
  SplitlyFaq,
  SplitlyFeatures,
  SplitlyFooter,
  SplitlyHero,
  SplitlyHowItWorks,
  SplitlyInsideApp,
} from "../../splitly";

export type SplitlyLandingTemplateProps = {
  /** Brand name shown across the hero, app section, FAQ and footer. */
  brand?: string;
  /**
   * Full template chrome: Lenis smooth scroll, page transition curtain and
   * scroll progress. Set false for embedded previews.
   */
  interactive?: boolean;
  className?: string;
};

/*
  Section order and surfaces
    hero          paper
    how it works  white   (sheet)
    inside app    paper   (sheet)
    features      white   (sheet)
    faq           white
    footer        ink     (sheet)

  `sheet` makes a section slide over the one above it with a rounded top edge.
  Remove the class from any section you want flush.
*/
export function SplitlyLandingTemplate({
  brand = "Splitly",
  interactive = true,
  className = "",
}: SplitlyLandingTemplateProps) {
  const content = (
    <>
      <main>
        <SplitlyHero brand={brand} />
        <SplitlyHowItWorks className="sheet" />
        <SplitlyInsideApp brand={brand} className="sheet" />
        <SplitlyFeatures brand={brand} className="sheet" />
        <SplitlyFaq brand={brand} />
      </main>
      <SplitlyFooter brand={brand} className="sheet" />
    </>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`splitly-surface min-h-dvh bg-paper text-ink antialiased ${className}`}
      >
        {interactive ? (
          <SmoothScroll>
            <PageTransitionProvider brand={brand}>
              <ScrollProgress />
              {content}
            </PageTransitionProvider>
          </SmoothScroll>
        ) : (
          content
        )}
      </div>
    </MotionConfig>
  );
}

export default SplitlyLandingTemplate;
