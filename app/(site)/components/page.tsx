import { CatalogPage } from "@/components/site/catalog-page";
import { componentItems } from "@/lib/registry";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Components",
  description:
    "Crafted React components built on the shadcn registry: Inky AI Chat, AI Chat Input, Message, Bubble, Chat Message, Attachment, Prompt Input, Suggestion, Code Block, Message Scroller, Marker, Reasoning, Tool, Markdown, Invoice Printer, Hold to Delete, Segment Dock, Confetti Button, Spinner, Rounded Carousel, Curved Carousel, Logo Intro, Velocity Tilt Progress, Signature, Button, and nine text animations including Depth Reveal, Glyph Cascade, Glyph Shuffle, Kinetic Type, Line Cascade, Liquid Morph, Magnetic Letters, Perspective Flip, and Pixel Dissolve.",
  path: "/components",
  keywords: [
    "React components",
    "shadcn components",
    "React text animations",
    "Text animation components",
    "Curved carousel",
    "WebGL carousel",
    "Logo intro",
    "Logo reveal animation",
    "Inky AI chat",
    "AI chat input",
    "Chat message component",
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
