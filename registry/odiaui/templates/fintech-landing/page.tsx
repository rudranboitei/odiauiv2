"use client";

import { MotionConfig } from "motion/react";
import { SiteHeader } from "../../blocks/hero-fintech/site-header";
import { Hero } from "../../blocks/hero-fintech/hero";
import { LogoSlider } from "../../blocks/hero-fintech/logo-slider";
import { Features, FeatureOrbit } from "../../blocks/features-fintech/features";
import { Pricing } from "../../blocks/pricing-fintech/pricing";
import { Faq } from "../../blocks/faq-fintech/faq";
import { Cta } from "../../blocks/cta-fintech/cta";
import { Footer } from "../../blocks/footer-fintech/footer";

const TEMPLATE_LINKS = [
  { label: "Features", href: "#features" },
  { label: "One App", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function FintechLandingTemplate() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh scroll-smooth bg-white text-neutral-950">
        <SiteHeader links={TEMPLATE_LINKS} ctaHref="#contact" />
        <main>
          <Hero />
          <LogoSlider />
          <Features />
          <FeatureOrbit />
          <Pricing ctaHref="#contact" />
          <Faq />
          <Cta />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
