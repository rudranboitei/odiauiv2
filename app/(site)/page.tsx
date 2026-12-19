import Link from "next/link";
import { blockItems, componentItems, items, templateItems, type Item } from "@/lib/registry";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";
import { Preview } from "@/components/site/preview";
import { Tabs } from "@/components/site/tabs";

export const metadata = createMetadata({ path: "/" });

const FEATURED_SLUGS = [
  "inky-chat",
  "invoice-printer",
  "hold-to-delete",
  "segment-dock",
  "splitly-hero",
] as const;

export default function Home() {
  const featured = FEATURED_SLUGS.map((slug) => items.find((item) => item.slug === slug)).filter(
    (item): item is Item => Boolean(item),
  );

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
      description: "Interactive React components: AI chat, thermal invoice printer, segment docks, hold-to-delete, carousels, and progress bars.",
      cta: "Browse all components",
      items: componentItems,
    },
    {
      href: "/blocks",
      title: "Blocks",
      description: "Full-section page blocks ready to drop into your app: Hero, Features, Pricing, FAQ, CTA, and Footer.",
      cta: "Browse all blocks",
      items: blockItems,
    },
    {
      href: "/templates",
      title: "Templates",
      description: "Complete multi-section landing pages assembled from odiaui blocks, including Fintech Landing and Splitly Landing.",
      cta: "Browse all templates",
      items: templateItems,
    },
  ];
  const overview = (
    <>
      <div className="flex items-center justify-between border-b border-line px-5 py-3 text-xs text-muted sm:px-9">
        <span>Featured previews ({featured.length} of {items.length})</span>
        <Link href="/components" className="hover:text-fg hover:underline">
          View all →
        </Link>
      </div>
      {featured.map((item) => (
        <Preview key={item.slug} item={item} />
      ))}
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
    </>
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
          <p>React components &amp; UI blocks by @rudranboitei</p>
          <a href="https://odiaui.xyz" className="underline">odiaui.xyz</a>
        </div>
        <p className="mt-4 text-xs text-muted">Free to copy<br />Built on the shadcn registry</p>
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
          <Link href="/components" className="hover:text-fg underline">Components ({componentItems.length})</Link>
          <Link href="/blocks" className="hover:text-fg underline">Blocks ({blockItems.length})</Link>
          <Link href="/templates" className="hover:text-fg underline">Templates ({templateItems.length})</Link>
          <Link href="/docs/installation" className="hover:text-fg underline">Installation</Link>
        </div>
      </header>
      <Tabs className="mt-8 border-b border-line px-5 pb-4 sm:px-9"
        right={<a href="https://github.com/rudranboitei" className="text-muted hover:text-fg">GitHub</a>}
        tabs={[{ label: "Overview", node: overview }, { label: "Information", node: info }]} />
    </>
  );
}
