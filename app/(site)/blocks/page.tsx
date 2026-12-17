import { CatalogPage } from "@/components/catalog-page";
import { blockItems } from "@/lib/registry";

export default function BlocksPage() {
  return (
    <CatalogPage
      title="Blocks"
      description="Full-section UI blocks ready to drop into your project."
      items={blockItems}
    />
  );
}
