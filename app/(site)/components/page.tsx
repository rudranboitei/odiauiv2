import { CatalogPage } from "@/components/site/catalog-page";
import { componentItems } from "@/lib/registry";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Components",
  description: "Copy-paste React components built on the shadcn registry: buttons, signature cards, segment docks, hold-to-delete, carousels, and progress bars.",
  path: "/components",
  keywords: ["React components", "shadcn components", "UI components", "odiaui"],
});

export default function ComponentsPage() {
  return (
    <CatalogPage
      title="Components"
      description="Copy-paste React components built on the shadcn registry."
      items={componentItems}
    />
  );
}
