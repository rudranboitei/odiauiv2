import type { Metadata } from "next";
import { Cta } from "@/components/fintech/cta";
import { Faq } from "@/components/fintech/faq";
import { Pricing } from "@/components/fintech/pricing";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <>
      <div className="pt-24 md:pt-32">
        <Pricing />
      </div>
      <Faq />
      <Cta />
    </>
  );
}
