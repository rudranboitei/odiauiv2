import { CatalogPage } from "@/components/site/catalog-page";
import { blockItems } from "@/lib/registry";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Blocks",
  description:
    "Full-section React and Tailwind CSS UI blocks ready to drop into your project: Portfolio Hero, Expanding Hero, Shrinking Hero, Fintech Hero, Features, Pricing, FAQ, CTA, Footer, and Splitly landing sections.",
  path: "/blocks",
  keywords: [
    "React UI blocks",
    "Tailwind CSS sections",
    "Portfolio hero",
    "Curved carousel hero",
    "Expanding hero",
    "Shrinking hero",
    "Fintech hero block",
    "Splitly blocks",
    "SaaS pricing block",
    "odiaui blocks",
  ],
});

export default function BlocksPage() {
  return (
    <CatalogPage
      title="Blocks"
      description="Full-section UI blocks ready to drop into your project."
      path="/blocks"
      items={blockItems}
    />
  );
}
