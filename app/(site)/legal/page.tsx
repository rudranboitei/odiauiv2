import Link from "next/link";
import { DocsShell } from "@/components/site/docs-shell";
import { ExternalIcon, ScaleIcon } from "@/components/site/icons";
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
          <code className="rounded-full bg-bg px-2 py-0.5 font-mono text-[11px] text-fg">public/brand/</code>{" "}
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
          No third-party analytics, ad trackers, user accounts, or tracking cookies. Browser storage only holds your local{" "}
          <code className="rounded-full bg-bg px-2 py-0.5 font-mono text-[11px] text-fg">theme</code> preference.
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
          <code className="rounded-full bg-bg px-2 py-0.5 font-mono text-[11px] text-fg">motion</code> or{" "}
          <code className="rounded-full bg-bg px-2 py-0.5 font-mono text-[11px] text-fg">lucide-react</code>) follow their own licenses.
        </>
      ),
    },
  ];

  return (
    <DocsShell navGroups={nav} backHref="/components" backLabel="Components">
      <div className="space-y-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <header className="space-y-2 border-b border-line pb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f2fc] px-3 py-1 text-[11px] font-medium text-[#145f9a] dark:bg-sky-500/15 dark:text-sky-300">
            <ScaleIcon className="size-3.5" />
            <span>Legal &amp; privacy</span>
          </span>
          <h1 className="text-3xl font-bold tracking-[-0.035em] text-fg sm:text-4xl">
            Legal &amp; License
          </h1>
          <p className="max-w-[540px] text-[14.5px] leading-relaxed text-muted-foreground">
            Clear licensing, brand boundaries, and zero-tracking privacy commitments.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="soft-card space-y-2.5 p-6">
              <span className="badge-blue px-2.5 py-0.5 text-[10.5px]">{section.tag}</span>
              <h2 className="pt-1 text-[16px] font-semibold tracking-tight text-fg">{section.title}</h2>
              <p className="text-[13.5px] leading-relaxed text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="pine-hero-bg relative overflow-hidden rounded-[26px] p-7 text-white sm:p-8">
          <div aria-hidden className="pine-grid-overlay pointer-events-none absolute inset-0" />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-base font-bold tracking-tight">Maintained by {AUTHOR_NAME}</p>
              <p className="mt-1 text-sm text-white/78">
                Open source on{" "}
                <a
                  href={AUTHOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4"
                >
                  GitHub (@rudranboitei)
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`${REPO_URL}/blob/main/LICENSE`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero-primary h-10 px-5 text-xs"
              >
                <span>View LICENSE</span>
                <ExternalIcon className="size-3.5" />
              </a>
              <Link href="/docs/installation" className="btn-hero-secondary h-10 px-5 text-xs">
                <span>Installation</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DocsShell>
  );
}
