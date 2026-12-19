import { Card } from "@/components/site/card";
import { CatalogPage } from "@/components/site/catalog-page";
import { templateItems } from "@/lib/registry";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Templates",
  description: "Full Next.js and React templates from odiaui, including the complete Dunepay Fintech Landing template.",
  path: "/templates",
  keywords: ["React templates", "Next.js templates", "fintech landing page", "odiaui templates"],
});

export default function TemplatesPage() {
  return (
    <div className="space-y-7">
      <CatalogPage
        title="Templates"
        description="Complete multi-section pages built from odiaui blocks and components."
        items={templateItems}
      />
      <Card className="bg-dot-grid px-5 py-6 text-center font-mono text-xs text-muted">
        more templates coming soon
      </Card>
    </div>
  );
}
