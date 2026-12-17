import { CatalogPage } from "@/components/site/catalog-page";
import { blockItems } from "@/lib/registry";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Blocks",
  description: "Full-section React and Tailwind CSS UI blocks ready to drop into your project, including Hero Fintech.",
  path: "/blocks",
  keywords: ["UI blocks", "React hero section", "fintech hero", "odiaui blocks"],
});

export default function BlocksPage() {
  return (
    <CatalogPage
      title="Blocks"
      description="Full-section UI blocks ready to drop into your project."
      items={blockItems}
    />
  );
}
