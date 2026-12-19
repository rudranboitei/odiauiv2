import { Cta } from "@/components/fintech/cta";
import { Developers } from "@/components/fintech/developers";
import { Faq } from "@/components/fintech/faq";
import { FeatureOrbit, Features } from "@/components/fintech/features";
import { HowItWorks } from "@/components/fintech/how-it-works";
import { Popular } from "@/components/fintech/popular";
import { Pricing } from "@/components/fintech/pricing";
import { Testimonials } from "@/components/fintech/testimonials";
import { Hero, LogoSlider } from "@/components/hero-fintech";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoSlider />
      <Popular />
      <Features />
      <HowItWorks />
      <FeatureOrbit />
      <Developers />
      <Testimonials />
      <Pricing />
      <Faq />
      <Cta />
    </>
  );
}
