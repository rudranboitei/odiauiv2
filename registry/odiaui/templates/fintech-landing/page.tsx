"use client";

import { SiteHeader } from "../../blocks/hero-fintech/site-header";
import { Hero } from "../../blocks/hero-fintech/hero";
import { LogoSlider } from "../../blocks/hero-fintech/logo-slider";
import { Features, FeatureOrbit } from "../../blocks/features-fintech/features";
import { Pricing } from "../../blocks/pricing-fintech/pricing";
import { Cta } from "../../blocks/cta-fintech/cta";
import { Footer } from "../../blocks/footer-fintech/footer";

const TEMPLATE_LINKS = [
  { label: "Features", href: "#features" },
  { label: "One App", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export function FintechLandingTemplate() {
  return (
    <div className="min-h-dvh bg-white text-neutral-950">
      <SiteHeader links={TEMPLATE_LINKS} />
      <main>
        <Hero />
        <LogoSlider />
        <Features />
        <FeatureOrbit />
        <Pricing />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
