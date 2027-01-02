"use client";

import { DynamicNavbar, type NavItem } from "@/registry/odiaui/components/dynamic-navbar";

const items: NavItem[] = [
  { label: "Hero", href: "#hero" },
  { label: "Features", href: "#features" },
  { label: "Why us", href: "#why" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const demoItems: NavItem[] = [
  { label: "Hero", href: "#dn-demo-hero" },
  { label: "Features", href: "#dn-demo-features" },
  { label: "Why us", href: "#dn-demo-why" },
  { label: "Pricing", href: "#dn-demo-pricing" },
  { label: "FAQ", href: "#dn-demo-faq" },
];

const sections = [
  { id: "features", title: "Features" },
  { id: "why", title: "Why us" },
  { id: "pricing", title: "Pricing" },
  { id: "faq", title: "FAQ" },
];

export function DynamicNavbarFullPreview() {
  return (
    <main className="bg-neutral-100 dark:bg-neutral-950">
      <DynamicNavbar items={items} action={{ label: "Get app", href: "#pricing" }} glassAtTop />
      <section
        id="hero"
        className="flex h-svh flex-col items-center justify-center gap-3 bg-linear-to-b from-red-600 via-orange-500 to-neutral-100 p-6 text-center text-4xl font-semibold tracking-tighter text-white sm:text-6xl dark:to-neutral-950"
      >
        <span>Scroll down</span>
        <span className="text-sm font-medium tracking-normal text-white/75 sm:text-base">
          The nav collapses to the active section as you scroll.
        </span>
      </section>
      {sections.map(({ id, title }) => (
        <section
          key={id}
          id={id}
          className="flex h-svh items-center justify-center p-6 text-4xl font-semibold tracking-tighter text-neutral-400 sm:text-6xl"
        >
          {title}
        </section>
      ))}
    </main>
  );
}

export function DynamicNavbarDemo() {
  return (
    <div className="relative h-[300px] w-full max-w-[760px] overflow-hidden rounded-2xl bg-neutral-100 [transform:translateZ(0)] sm:h-[400px] [[data-catalog-card]_&]:h-full [[data-catalog-card]_&]:max-w-full dark:bg-neutral-950">
      <DynamicNavbar items={demoItems} action={{ label: "Get app", href: "#dn-demo-pricing" }} glassAtTop />
      <section
        id="dn-demo-hero"
        className="flex h-full flex-col items-center justify-center gap-2 bg-linear-to-b from-red-600 via-orange-500 to-neutral-100 p-6 text-center text-3xl font-semibold tracking-tighter text-white sm:text-5xl dark:to-neutral-950"
      >
        <span>Scroll down</span>
        <span className="text-xs font-medium tracking-normal text-white/75 sm:text-sm">
          Floating pill navbar with scroll-aware active state
        </span>
      </section>
    </div>
  );
}
