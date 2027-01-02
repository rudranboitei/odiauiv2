"use client";

import { motion } from "motion/react";
import { useId, useState } from "react";
import {
  WordReveal,
  type RevealMedia,
  type WordRevealVariant,
} from "@/registry/odiaui/components/word-reveal";

const MEDIA: Record<string, RevealMedia> = {
  coffee: { src: "https://picsum.photos/seed/coffee/800/600", alt: "A cup of coffee" },
  cat: { src: "https://picsum.photos/seed/cat/800/600", alt: "A cat" },
  flower: { src: "https://picsum.photos/seed/flower/800/600", alt: "A flower" },
  temple: { src: "https://picsum.photos/seed/temple/800/600", alt: "An old temple" },
  rocket: { src: "https://picsum.photos/seed/rocket/800/600", alt: "A rocket lifting off" },
  stars: { src: "https://picsum.photos/seed/stars/800/600", alt: "A sky full of stars" },
};

const TEXT =
  "Mornings start with {coffee}, a lazy {cat}, a fresh {flower}, an old {temple}, then a {rocket} to the {stars}.";

const OPTIONS: WordRevealVariant[] = ["follow", "inline", "backdrop"];

function WordRevealStage({ full = false }: { full?: boolean }) {
  const [variant, setVariant] = useState<WordRevealVariant>("follow");
  const pillId = useId();

  return (
    <div
      className={
        full
          ? "flex min-h-dvh w-full flex-col items-center justify-center gap-5 bg-neutral-100 p-4 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-100"
          : "flex w-full max-w-4xl flex-col items-center gap-4 rounded-2xl bg-neutral-100 p-4 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-100"
      }
    >
      <WordReveal text={TEXT} media={MEDIA} variant={variant} className="w-full rounded-3xl" />
      <nav aria-label="Reveal style" className="flex gap-1 rounded-full bg-neutral-950 p-1.5 dark:bg-white">
        {OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={variant === option}
            onClick={() => setVariant(option)}
            className={`relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium capitalize ${
              variant === option ? "text-neutral-950 dark:text-white" : "text-white dark:text-neutral-950"
            }`}
          >
            {variant === option && (
              <motion.span
                layoutId={`reveal-pill-${pillId}`}
                className="absolute inset-0 rounded-full bg-white dark:bg-neutral-950"
              />
            )}
            <span className="relative">{option}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export function WordRevealDemo() {
  return <WordRevealStage />;
}

export function WordRevealFullPreview() {
  return <WordRevealStage full />;
}
