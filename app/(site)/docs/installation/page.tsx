import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { Card } from "@/components/site/card";
import { Code } from "@/components/site/code";
import { Command } from "@/components/site/install";
import { AUTHOR_NAME, AUTHOR_URL, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Installation",
  description: "How to install odiaui React components and blocks using the shadcn CLI or manual setup with Tailwind CSS v4.",
  path: "/docs/installation",
  type: "article",
  keywords: ["odiaui installation", "shadcn cli", "Tailwind CSS v4 setup", "React UI setup"],
});

export default async function Installation() {
  const utils = await readFile(path.join(process.cwd(), "lib", "utils.ts"), "utf8");

  const steps = [
    {
      title: "Initialize shadcn in your React or Next.js project",
      description: "Make sure Tailwind CSS is configured, then run the init command.",
      node: <Command args="init" />,
    },
    {
      title: "Add any odiaui component, block, or template",
      description: "Install directly via the registry URL—files are copied into your project.",
      node: <Command args="add https://odiaui.xyz/r/inky-chat.json" />,
    },
    {
      title: "Manual setup: add the class helper (if used)",
      description: "Some components use cn() from lib/utils.ts. Install clsx and tailwind-merge first.",
      node: (
        <div className="space-y-4">
          <Code lang="bash" title="npm" code="npm install clsx tailwind-merge" />
          <Code title="lib/utils.ts" code={utils} />
        </div>
      ),
    },
    {
      title: "Enable class-based dark mode in Tailwind v4",
      description: "Add this variant rule in app/globals.css after @import \"tailwindcss\";.",
      node: (
        <Code
          lang="css"
          title="app/globals.css"
          code='@custom-variant dark (&:where(.dark, .dark *));'
        />
      ),
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: "Installing odiaui React components & blocks",
        description:
          "How to install odiaui React components and blocks using the shadcn CLI or manual setup with Tailwind CSS v4.",
        url: `${SITE_URL}/docs/installation`,
        author: { "@type": "Person", name: AUTHOR_NAME, url: AUTHOR_URL },
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Installation", item: `${SITE_URL}/docs/installation` },
        ],
      },
    ],
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 px-1 font-mono text-xs text-muted-foreground">
        <Link href="/" className="hover:text-fg">home</Link>
        <span aria-hidden>/</span>
        <span className="font-medium text-fg">installation</span>
      </nav>

      <header className="space-y-2 px-1">
        <h1 className="text-2xl font-semibold tracking-[-0.025em] text-fg sm:text-[30px]">Installation</h1>
        <p className="max-w-[620px] text-[15px] leading-relaxed text-muted-foreground">
          Every component in odiaui works with React, Tailwind CSS v4, and the shadcn CLI. Install with one command or copy the source manually.
        </p>
      </header>

      <Card className="p-5 sm:p-7">
        <ol className="space-y-7">
          {steps.map((step, idx) => (
            <li key={step.title} className="relative pl-10">
              {idx < steps.length - 1 && (
                <span aria-hidden className="absolute bottom-[-28px] left-[13px] top-7 w-px bg-line" />
              )}
              <span className="absolute left-0 top-0 grid size-7 place-items-center rounded-md border border-line bg-panel font-mono text-[11px] font-semibold text-fg">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h2 className="text-sm font-semibold text-fg">{step.title}</h2>
              <p className="mb-3 mt-1 text-sm text-muted-foreground">{step.description}</p>
              <div className="min-w-0">{step.node}</div>
            </li>
          ))}
        </ol>
      </Card>

      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-semibold text-fg">Ready to explore?</p>
            <p className="text-xs text-muted-foreground">Jump into components, full-section blocks, or complete templates.</p>
          </div>
          <div className="flex flex-wrap gap-3 font-mono text-xs font-medium">
            <Link href="/components" className="rounded-md border border-line bg-panel px-3 py-1.5 text-fg hover:bg-bg">
              components →
            </Link>
            <Link href="/blocks" className="rounded-md border border-line bg-panel px-3 py-1.5 text-fg hover:bg-bg">
              blocks →
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
}
