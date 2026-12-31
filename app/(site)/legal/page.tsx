import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DocsShell } from "@/components/site/docs-shell";
import { nav } from "@/lib/nav";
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
          All components, blocks, and templates in the{" "}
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
          (© 2026 {AUTHOR_NAME}). Copy, modify, and ship in personal or commercial apps freely.
        </>
      ),
    },
    {
      id: "brand-assets",
      tag: "Brand",
      title: "Brand name & marks",
      body: (
        <>
          While component code is MIT-licensed, the <strong className="font-medium text-fg">odiaui</strong> name, wordmark, and brand assets in{" "}
          <code className="rounded border border-line bg-panel px-1 py-0.5 font-mono text-[11px] text-fg">public/brand/</code>{" "}
          remain reserved. Do not clone this docs site to imply official endorsement.
        </>
      ),
    },
    {
      id: "privacy",
      tag: "Privacy",
      title: "Zero tracking & no cookies",
      body: (
        <>
          No third-party analytics, ad trackers, user accounts, or tracking cookies. Browser storage only holds your local light/dark{" "}
          <code className="rounded border border-line bg-panel px-1 py-0.5 font-mono text-[11px] text-fg">theme</code> preference.
        </>
      ),
    },
    {
      id: "terms",
      tag: "Terms",
      title: "Provided as-is",
      body: (
        <>
          Provided &ldquo;as is&rdquo; without warranty. Installed third-party dependencies (such as{" "}
          <code className="rounded border border-line bg-panel px-1 py-0.5 font-mono text-[11px] text-fg">motion</code> or{" "}
          <code className="rounded border border-line bg-panel px-1 py-0.5 font-mono text-[11px] text-fg">lucide-react</code>) follow their own licenses.
        </>
      ),
    },
  ];

  return (
    <DocsShell navGroups={nav} backHref="/components" backLabel="Components">
      <div className="space-y-6 pt-2">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <header className="space-y-1.5 border-b border-line pb-5">
          <h1 className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Legal &amp; License
          </h1>
          <p className="max-w-[540px] text-sm leading-relaxed text-muted-foreground">
            Clear licensing, brand boundaries, and zero-tracking privacy commitments.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="space-y-2 rounded-2xl border border-line bg-surface p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-fg">{section.title}</h2>
                <span className="rounded-full border border-line bg-panel px-2 py-0.5 text-[10.5px] text-muted-foreground">
                  {section.tag}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-panel/50 p-4 sm:p-5">
          <div>
            <p className="text-sm font-semibold text-fg">Maintained by {AUTHOR_NAME}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Open source on{" "}
              <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="text-fg underline underline-offset-4">
                GitHub (@rudranboitei)
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={`${REPO_URL}/blob/main/LICENSE`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary h-8 px-4 text-xs"
            >
              <span>View LICENSE</span>
              <ArrowUpRight className="size-3.5" />
            </a>
            <Link href="/docs/installation" className="btn-secondary h-8 px-4 text-xs">
              Installation
            </Link>
          </div>
        </div>
      </div>
    </DocsShell>
  );
}
