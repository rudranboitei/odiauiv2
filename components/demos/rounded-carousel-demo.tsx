"use client";

import { RoundedCarousel } from "@/registry/odiaui/components/rounded-carousel";

const url = (seed: string) => `https://picsum.photos/seed/${seed}/800/1200`;

const slides = [
  {
    image: url("amber"),
    title: "Built for every hour of the day",
    text: "One calm place to see what matters and act on it, morning or midnight.",
  },
  { image: url("harbor"), alt: "Harbor" },
  { image: url("forest"), alt: "Forest" },
  {
    image: url("studio"),
    title: "Start small and grow steadily",
    text: "Clear tools that stay out of your way as your work gets bigger.",
  },
  { image: url("dune"), alt: "Dune" },
];

export function RoundedCarouselDemo() {
  return (
    <div className="relative isolate z-0 w-full overflow-hidden">
      <RoundedCarousel slides={slides} className="py-4" />
    </div>
  );
}
