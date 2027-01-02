"use client"

import type { CSSProperties } from "react"
import {
  OdaiuiGallery,
  type OdaiuiGalleryHeadline,
  type OdaiuiGalleryImage,
} from "@/registry/odiaui/components/odaiui-gallery"

// Demo photography is loaded from Picsum with the original gallery captions.
const PHOTOS: [string, string][] = [
  ["neon-vr", "Neon VR goggles"],
  ["gold-hoops", "Gold hoop close-up"],
  ["bold-fashion", "Bold fashion"],
  ["purple-light", "Silver and purple light"],
  ["mono-earrings", "Black and white earrings"],
  ["green-holo", "Neon green holographic"],
  ["iridescent", "Iridescent fabric"],
  ["profile", "Profile portrait"],
  ["neon-makeup", "Neon makeup"],
  ["silver-earrings", "Moody silver earrings"],
  ["bold-style", "Bold style"],
  ["neon-beauty", "Neon beauty"],
  ["gold-earrings", "Black top, gold earrings"],
  ["reflective-green", "Reflective green"],
  ["metallic-light", "Metallic light"],
  ["mono-profile", "Monochrome profile"],
  ["statement-look", "Statement look"],
  ["holo-highlights", "Holographic highlights"],
  ["olive-studio", "Olive studio"],
  ["holo-portrait", "Holographic portrait"],
  ["mono-hoops", "Hoops in monochrome"],
  ["vr-headset", "VR headset"],
  ["rich-textures", "Rich textures"],
  ["silver-neon", "Silver and neon"],
]

const images: OdaiuiGalleryImage[] = PHOTOS.map(([seed, caption]) => ({
  src: `https://picsum.photos/seed/odaiui-${seed}/480/640`,
  alt: caption,
  caption,
}))

const headlines: OdaiuiGalleryHeadline[] = [
  { top: "Every idea", accent: "deserves" },
  { top: "a little", accent: "depth" },
  { top: "and its own", accent: "orbit" },
]

const GOOGLE_FONTS =
  "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap"

const fontStyle = {
  fontFamily: "'Figtree', system-ui, sans-serif",
  "--font-serif": "'Instrument Serif', Georgia, serif",
} as CSSProperties

export function OdaiuiGalleryDemo() {
  return (
    <div
      style={fontStyle}
      className="relative h-[320px] w-full overflow-hidden rounded-2xl border border-border bg-background text-foreground sm:h-[400px] [[data-catalog-card]_&]:h-full [[data-catalog-card]_&]:rounded-none [[data-catalog-card]_&]:border-0"
    >
      <link rel="stylesheet" precedence="default" href={GOOGLE_FONTS} />
      <OdaiuiGallery
        images={images}
        headlines={headlines}
        count={16}
        speed={1}
        depth={1}
        scrollLength="100%"
        showControls={false}
        className="h-full [&>div]:h-full"
      />
    </div>
  )
}

export function OdaiuiGalleryFullPreview() {
  return (
    <main style={fontStyle} className="bg-background text-foreground">
      <link rel="stylesheet" precedence="default" href={GOOGLE_FONTS} />
      <OdaiuiGallery images={images} headlines={headlines} speed={1} depth={1} />
    </main>
  )
}
