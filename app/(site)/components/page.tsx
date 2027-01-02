import { CatalogPage } from "@/components/site/catalog-page";
import { componentItems } from "@/lib/registry";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Components",
  description:
    "Crafted React components built on the shadcn registry: Invoice Printer, Hold to Delete, Segment Dock, Confetti Button, Spinner, Rounded Carousel, Curved Carousel, Infinite Gallery, Odaiui Gallery, Before After Slider, Gravity Play, Word Reveal, Hover Select, Text Reveal Scroll, Bottom Nav, Dynamic Navbar, Logo Intro, Velocity Tilt Progress, Signature, Signature Preloader, Button, Toast, and nine text animations including Depth Reveal, Glyph Cascade, Glyph Shuffle, Kinetic Type, Line Cascade, Liquid Morph, Magnetic Letters, Perspective Flip, and Pixel Dissolve.",
  path: "/components",
  keywords: [
    "React components",
    "shadcn components",
    "React text animations",
    "Text animation components",
    "Curved carousel",
    "WebGL carousel",
    "Infinite gallery",
    "WebGL gallery",
    "Odaiui gallery",
    "3D image gallery",
    "Scroll image gallery",
    "Before after slider",
    "Image comparison slider",
    "Gravity play",
    "Physics playground",
    "Word reveal",
    "Text image reveal",
    "Text reveal scroll",
    "Scroll text animation",
    "Bottom nav",
    "Liquid bottom navigation",
    "Mobile tab bar",
    "Hover select",
    "Selectable wrapper",
    "Signature preloader",
    "Page loader animation",
    "Dynamic navbar",
    "Scroll navigation",
    "Logo intro",
    "Logo reveal animation",
    "Invoice printer React",
    "Hold to delete button",
    "Segment dock",
    "Spinner",
    "odiaui components",
  ],
});

export default function ComponentsPage() {
  return (
    <CatalogPage
      title="Components"
      description="Crafted React components built on the shadcn registry."
      path="/components"
      items={componentItems}
    />
  );
}
