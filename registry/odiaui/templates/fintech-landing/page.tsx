"use client";

import { MotionConfig } from "motion/react";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { PageTransitionProvider } from "@/components/motion/page-transition";
import { Hero, LogoSlider, SiteHeader } from "@/components/hero-fintech";
import { Popular } from "@/components/fintech/popular";
import { Features, FeatureOrbit } from "@/components/fintech/features";
import { HowItWorks } from "@/components/fintech/how-it-works";
import { Developers } from "@/components/fintech/developers";
import { Testimonials } from "@/components/fintech/testimonials";
import { Pricing } from "@/components/fintech/pricing";
import { Faq } from "@/components/fintech/faq";
import { Cta } from "@/components/fintech/cta";
import { Footer } from "@/components/fintech/footer";

export type FintechLandingTemplateProps = {
  /** Brand name shown in header, page transition curtain, and footer. */
  brand?: string;
  /**
   * Full template chrome: Lenis smooth scroll and page transition curtain.
   * Set false for embedded previews.
   */
  interactive?: boolean;
  className?: string;
};

const TEMPLATE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "Developers", href: "#developers" },
  { label: "Pricing", href: "#pricing" },
  { label: "Customers", href: "#customers" },
  { label: "Contact", href: "#contact" },
];

export function FintechLandingTemplate({
  brand = "Dunepay",
  interactive = true,
  className = "",
}: FintechLandingTemplateProps) {
  const content = (
    <>
      <SiteHeader links={TEMPLATE_LINKS} ctaHref="#contact" />
      <main>
        <Hero />
        <LogoSlider />
        <Popular />
        <Features />
        <HowItWorks />
        <FeatureOrbit />
        <Developers ctaHref="#contact" />
        <Testimonials />
        <Pricing ctaHref="#contact" />
        <Faq />
        <Cta />
      </main>
      <Footer brand={brand} />
    </>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className={`fintech-surface min-h-dvh bg-white text-[#666] ${className}`}>
        {interactive ? (
          <SmoothScroll>
            <PageTransitionProvider brand={brand}>{content}</PageTransitionProvider>
          </SmoothScroll>
        ) : (
          content
        )}
      </div>
    </MotionConfig>
  );
}

export default FintechLandingTemplate;
