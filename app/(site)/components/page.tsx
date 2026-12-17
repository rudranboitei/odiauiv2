import { CatalogPage } from "@/components/catalog-page";
import { componentItems } from "@/lib/registry";

export default function ComponentsPage() {
  return (
    <CatalogPage
      title="Components"
      description="Copy-paste React components built on the shadcn registry."
      items={componentItems}
    />
  );
}
