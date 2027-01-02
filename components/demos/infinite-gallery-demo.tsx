"use client";

import {
  InfiniteGallery,
  type GalleryItem,
} from "@/registry/odiaui/components/infinite-gallery/InfiniteGallery";

// Remote hosts must allow CORS for WebGL textures.
const SEEDS: [name: string, ratio: number][] = [
  ["tunnel", 1],
  ["runner", 1.35],
  ["bloom", 1.1],
  ["portrait", 1.2],
  ["figure", 1.4],
  ["ridge", 0.9],
  ["studio", 1.25],
  ["street", 1],
  ["coast", 1.15],
  ["neon", 1.3],
  ["glass", 0.85],
  ["motion", 1.2],
  ["garden", 1.25],
  ["summit", 1.05],
  ["shadow", 1.35],
  ["market", 0.95],
];

const items: GalleryItem[] = SEEDS.map(([name, ratio]) => ({
  src: `https://picsum.photos/seed/${name}/640/${Math.round(640 * ratio)}`,
  alt: name[0].toUpperCase() + name.slice(1),
  ratio,
}));

export function InfiniteGalleryDemo() {
  return (
    <div className="h-[300px] w-full overflow-hidden rounded-2xl sm:h-[420px] [[data-catalog-card]_&]:h-full [[data-catalog-card]_&]:min-h-0">
      <InfiniteGallery items={items} />
    </div>
  );
}

export function InfiniteGalleryFullPreview() {
  return (
    <div className="h-dvh w-full">
      <InfiniteGallery items={items} />
    </div>
  );
}
