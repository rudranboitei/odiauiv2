"use client";

import { useEffect, useRef, useState } from "react";
import {
  About,
  ContactCta,
  Enquiry,
  Faq,
  Footer,
  Header,
  Hero,
  HowItWorks,
  Instagram,
  Interactions,
  Owner,
  Products,
  Reviews,
  Serve,
  Services,
  Stats,
  Symbols,
  Why,
  Work,
} from "../../ganesh-glass-house";

export type GaneshGlassHouseTemplateProps = {
  /**
   * Enables the JS-driven interactions, scroll reveals and scroll progress bar.
   * Set false for static embedded previews.
   */
  interactive?: boolean;
  className?: string;
};

/**
 * Self-contained home page preview of the Ganesh Glass House template.
 * The installed app/layout.tsx renders Symbols, Header, Footer and Interactions
 * around the route pages; this wrapper mirrors that chrome for previews.
 */
export function GaneshGlassHouseTemplate({
  interactive = true,
  className = "",
}: GaneshGlassHouseTemplateProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!interactive || !el) {
      el?.classList.remove("js");
      setActive(false);
      return;
    }
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("js");
    }
    setActive(true);
    return () => {
      el.classList.remove("js");
      setActive(false);
    };
  }, [interactive]);

  return (
    <div
      ref={rootRef}
      className={`gh-surface group/html relative min-h-dvh overflow-x-clip bg-gh-page font-gh-sans font-normal text-[17px] leading-[1.5] tracking-[-.02em] text-gh-ink antialiased [--pad:20px] min-[900px]:[--pad:48px] ${className}`}
    >
      <Symbols />
      <Header />
      <main>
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
      </main>
      <Footer />
      {interactive && active && <Interactions />}
    </div>
  );
}

export default GaneshGlassHouseTemplate;
