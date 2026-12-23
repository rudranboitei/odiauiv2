import type { Metadata } from "next";

import {
  About,
  ContactCta,
  Enquiry,
  Faq,
  Hero,
  HowItWorks,
  Instagram,
  Owner,
  Products,
  Reviews,
  Serve,
  Services,
  Stats,
  Why,
  Work,
} from "@/components/ganesh-glass-house";

export const metadata: Metadata = {
  title: { absolute: "Ganesh Glass House | Glass & Building Materials in Kuakhia" },
  description: "Glass and building materials store on Sahoo Market, Kuakhia. Open every day 9 AM to 8 PM.",
};

export default function Page() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Owner />
      <Services />
      <Products />
      <Why />
      <HowItWorks />
      <Serve />
      <Work />
      <Instagram />
      <Reviews />
      <Faq />
      <Enquiry />
      <ContactCta />
    </>
  );
}
