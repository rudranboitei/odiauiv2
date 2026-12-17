import Link from "next/link";
import { blockItems, componentItems, templateItems } from "@/lib/registry";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { Tabs } from "@/components/site/tabs";

export const metadata = createMetadata({ path: "/" });

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
      },
      {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        sameAs: ["https://github.com/rudranboitei", "https://x.com/rudranboitei"],
      },
    ],
  };
  const sections = [
    {
      href: "/components",
      title: "Components",
      description: "Buttons, signature cards, segment docks, hold-to-delete, carousels, and progress bars.",
      cta: "Browse components",
      items: componentItems,
    },
    {
      href: "/blocks",
      title: "Blocks",
      description: "Full-section page blocks ready to drop into your app: Hero, Features, Pricing, CTA, and Footer.",
      cta: "Browse blocks",
      items: blockItems,
    },
    {
      href: "/templates",
      title: "Templates",
      description: "Complete multi-section landing pages assembled from odiaui blocks, starting with Fintech Landing.",
      cta: "Browse templates",
      items: templateItems,
    },
  ];
  const overview = (
    <div className="divide-y divide-line">
      {sections.map((section) => (
        <Link key={section.href} href={section.href} className="block px-5 py-9 transition-colors hover:bg-panel/40 sm:px-9">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-medium">{section.title}</h2>
            <span className="font-mono text-xs text-muted">
              {section.items.length} {section.items.length === 1 ? "item" : "items"}
            </span>
          </div>
          <p className="mt-1 text-muted">{section.description}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {section.items.map((item) => (
              <span key={item.slug} className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted">
                {item.title}
              </span>
            ))}
          </div>
          <span className="mt-4 inline-block text-xs text-muted underline">{section.cta}</span>
        </Link>
      ))}
    </div>
  );
  const info = (
    <div className="space-y-3 px-5 py-9 sm:px-9">
      <p>odiaui is a copy-paste React component library built on the shadcn registry.</p>
      <p className="text-muted">Install with one command or copy the source. The code lives in your project, so you can change anything.</p>
      <Link href="/docs/installation" className="underline">Get started</Link>
    </div>
  );
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="px-5 pt-[76px] sm:px-9">
        <img src="/profile.jpg" alt="@rudranboitei" className="size-[46px] rounded-full object-cover" />
        <div className="mt-5">
          <h1>odiaui</h1>
          <p>React components by @rudranboitei</p>
          <a href="https://odiaui.xyz" className="underline">odiaui.xyz</a>
        </div>
        <p className="mt-4 text-xs text-muted">Free to copy<br />Built on the shadcn registry</p>
      </header>
      <Tabs className="mt-8 border-b border-line px-5 pb-4 sm:px-9"
        right={<a href="https://github.com/rudranboitei" className="text-muted hover:text-fg">GitHub</a>}
        tabs={[{ label: "Overview", node: overview }, { label: "Information", node: info }]} />
    </>
  );
}
