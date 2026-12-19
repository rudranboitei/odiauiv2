import { CatalogPage } from "@/components/site/catalog-page";
import { componentItems } from "@/lib/registry";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Components",
  description:
    "Copy-paste React components built on the shadcn registry: Inky AI Chat, Invoice Printer, Hold to Delete, Segment Dock, Confetti Button, Rounded Carousel, Velocity Tilt Progress, Signature, and Button.",
  path: "/components",
  keywords: [
    "React components",
    "shadcn components",
    "Inky AI chat",
    "Invoice printer React",
    "Hold to delete button",
    "Segment dock",
    "odiaui components",
  ],
});

export default function ComponentsPage() {
  return (
    <CatalogPage
      title="Components"
      description="Copy-paste React components built on the shadcn registry."
      path="/components"
      items={componentItems}
    />
  );
}
