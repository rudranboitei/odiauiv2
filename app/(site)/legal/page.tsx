import Link from "next/link";
import { Card } from "@/components/site/card";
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
      tag: "mit license",
      title: "Open-source component code",
      body: (
        <>
          All UI components, blocks, and templates published in the{" "}
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-fg underline">
            odiaui repository
          </a>{" "}
          are released under the{" "}
          <a
            href="https://opensource.org/licenses/MIT"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-fg underline"
          >
            MIT License
          </a>{" "}
          (Copyright © 2026 {AUTHOR_NAME}). You may copy, modify, publish, and ship them in personal or commercial projects without attribution requirements, provided the copyright and permission notice is kept in redistributed source copies.
        </>
      ),
    },
    {
      tag: "brand & trademark",
      title: "Brand name, marks & documentation assets",
      body: (
        <>
          While the component source code is MIT-licensed, the <strong className="font-medium text-fg">odiaui</strong> name, wordmark, logo tiles, social banners, and brand kit files in{" "}
          <code className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">public/brand/</code>{" "}
          remain reserved. Please do not clone this documentation site or use the odiaui brand marks to imply official endorsement.
        </>
      ),
    },
    {
      tag: "privacy",
      title: "Zero tracking & no cookies",
      body: (
        <>
          odiaui does not run third-party analytics, ad trackers, user accounts, or tracking cookies. The only browser storage used is a local theme preference key (<code className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">theme</code> via <code className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">next-themes</code>) so light/dark mode stays consistent across visits.
        </>
      ),
    },
    {
      tag: "terms",
      title: "Provided as-is & third-party packages",
      body: (
        <>
          All code is provided &ldquo;as is&rdquo; without warranty of any kind. Components installed via the shadcn CLI may pull third-party open-source packages (such as <code className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">motion</code>, <code className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">lucide-react</code>, or <code className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-xs text-fg">@radix-ui/react-slot</code>), each governed by its own respective open-source license.
        </>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 px-1 font-mono text-xs text-muted-foreground">
        <Link href="/" className="hover:text-fg">home</Link>
        <span aria-hidden>/</span>
        <span className="font-medium text-fg">legal</span>
      </nav>

      <header className="space-y-2 px-1">
        <h1 className="text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[30px]">Legal &amp; License</h1>
        <p className="max-w-[620px] text-[15px] leading-relaxed text-muted-foreground">
          Clear licensing, brand boundaries, and privacy commitments for using odiaui in personal and commercial projects.
        </p>
      </header>

      <Card className="p-5 sm:p-7">
        <ol className="space-y-7">
          {sections.map((section, idx) => (
            <li key={section.tag} className="relative pl-10">
              {idx < sections.length - 1 && (
                <span aria-hidden className="absolute bottom-[-28px] left-[13px] top-7 w-px bg-line" />
              )}
              <span className="absolute left-0 top-0 grid size-7 place-items-center rounded-md border border-line bg-panel font-mono text-[11px] font-semibold text-fg">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-semibold text-fg">{section.title}</h2>
                <span className="rounded border border-line bg-panel px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  {section.tag}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{section.body}</p>
            </li>
          ))}
        </ol>
      </Card>

      <Card className="bg-dot-grid p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-semibold text-fg">Questions or attribution requests?</p>
            <p className="text-xs text-muted-foreground">
              Maintained by{" "}
              <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="text-fg hover:underline">
                {AUTHOR_NAME} (@rudranboitei)
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-xs font-medium">
            <a
              href={`${REPO_URL}/blob/main/LICENSE`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-line bg-surface px-3 py-1.5 text-fg hover:border-fg/35"
            >
              view MIT LICENSE ↗
            </a>
            <Link
              href="/docs/installation"
              className="rounded-md border border-line bg-surface px-3 py-1.5 text-muted-foreground hover:border-fg/35 hover:text-fg"
            >
              installation →
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}
