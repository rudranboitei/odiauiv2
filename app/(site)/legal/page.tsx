import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Card } from "@/components/site/card";
import { PageWithToc, type TocEntry } from "@/components/site/toc";
import { AUTHOR_NAME, AUTHOR_URL, REPO_URL, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Legal & License",
  description:
    "MIT open-source license, brand asset rules, zero-tracking privacy policy, and terms of use for odiaui.",
  path: "/legal",
  type: "article",
  keywords: ["odiaui license", "MIT license", "privacy policy", "terms of use"],
});

export default function LegalPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: `Legal & License — ${SITE_NAME}`,
        description:
          "MIT open-source license, brand asset rules, zero-tracking privacy policy, and terms of use for odiaui.",
        url: `${SITE_URL}/legal`,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Legal", item: `${SITE_URL}/legal` },
        ],
      },
    ],
  };

  const sections = [
    {
      id: "mit-license",
      tag: "MIT License",
      title: "Open-source component code",
      body: (
        <>
          All UI components, blocks, and templates published in the{" "}
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-fg underline underline-offset-4">
            odiaui repository
          </a>{" "}
          are released under the{" "}
          <a
            href="https://opensource.org/licenses/MIT"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-fg underline underline-offset-4"
          >
            MIT License
          </a>{" "}
          (Copyright © 2026 {AUTHOR_NAME}). You may copy, modify, publish, and ship them in personal or commercial projects without attribution requirements, provided the copyright and permission notice is kept in redistributed source copies.
        </>
      ),
    },
    {
      id: "brand-assets",
      tag: "Brand & Trademark",
      title: "Brand name, marks & documentation assets",
      body: (
        <>
          While the component source code is MIT-licensed, the <strong className="font-medium text-fg">odiaui</strong> name, wordmark, logo tiles, social banners, and brand kit files in{" "}
          <code className="rounded-md border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">public/brand/</code>{" "}
          remain reserved. Please do not clone this documentation site or use the odiaui brand marks to imply official endorsement.
        </>
      ),
    },
    {
      id: "privacy",
      tag: "Privacy",
      title: "Zero tracking & no cookies",
      body: (
        <>
          odiaui does not run third-party analytics, ad trackers, user accounts, or tracking cookies. The only browser storage used is a local theme preference key (<code className="rounded-md border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">theme</code> via <code className="rounded-md border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">next-themes</code>) so light/dark mode stays consistent across visits.
        </>
      ),
    },
    {
      id: "terms",
      tag: "Terms",
      title: "Provided as-is & third-party packages",
      body: (
        <>
          All code is provided &ldquo;as is&rdquo; without warranty of any kind. Components installed via the shadcn CLI may pull third-party open-source packages (such as <code className="rounded-md border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">motion</code> or <code className="rounded-md border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">lucide-react</code>), each governed by its own respective open-source license.
        </>
      ),
    },
  ];

  const toc: TocEntry[] = [
    { id: "mit-license", label: "1. MIT License" },
    { id: "brand-assets", label: "2. Brand & Trademark" },
    { id: "privacy", label: "3. Zero tracking" },
    { id: "terms", label: "4. Terms of use" },
  ];

  return (
    <PageWithToc
      toc={toc}
      ctaTitle="MIT Licensed"
      ctaBody="Free to use in personal and commercial production apps."
      ctaHref={`${REPO_URL}/blob/main/LICENSE`}
      ctaLabel="View LICENSE"
      ctaExternal
    >
      <div className="space-y-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-fg">
            Docs
          </Link>
          <ChevronRight className="size-3.5 shrink-0 opacity-60" />
          <span className="font-medium text-fg">Legal &amp; License</span>
        </nav>

        <header className="space-y-2.5">
          <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">Legal &amp; License</h1>
          <p className="max-w-[640px] text-[15.5px] leading-relaxed text-muted-foreground sm:text-base">
            Clear licensing, brand boundaries, and privacy commitments for using odiaui in personal and commercial projects.
          </p>
        </header>

        <Card className="divide-y divide-line p-0">
          {sections.map((section, idx) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="grid size-6 place-items-center rounded-md border border-line bg-panel font-mono text-[11px] font-semibold text-fg">
                  {idx + 1}
                </span>
                <h2 className="text-base font-semibold text-fg">{section.title}</h2>
                <span className="rounded-full border border-line bg-panel px-2 py-0.5 text-[11px] text-muted-foreground">
                  {section.tag}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </Card>

        <Card className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
            <div>
              <p className="font-semibold text-fg">Questions or attribution requests?</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Maintained by{" "}
                <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="text-fg hover:underline">
                  {AUTHOR_NAME} (@rudranboitei)
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 text-xs font-medium">
              <a
                href={`${REPO_URL}/blob/main/LICENSE`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary h-9 px-4 text-xs"
              >
                <span>View MIT License</span>
                <ArrowUpRight className="size-3.5" />
              </a>
              <Link href="/docs/installation" className="btn-secondary h-9 px-4 text-xs">
                Installation
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </PageWithToc>
  );
}
