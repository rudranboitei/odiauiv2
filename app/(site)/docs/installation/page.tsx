import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Card } from "@/components/site/card";
import { Code } from "@/components/site/code";
import { Command } from "@/components/site/install";
import { CopyPageButton } from "@/components/site/copy-page";
import { PageWithToc, type TocEntry } from "@/components/site/toc";
import { AUTHOR_NAME, AUTHOR_URL, SITE_NAME, SITE_URL, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Installation",
  description:
    "How to install odiaui React components and blocks using the shadcn CLI or manual setup with Tailwind CSS v4.",
  path: "/docs/installation",
  type: "article",
  keywords: ["odiaui installation", "shadcn cli", "Tailwind CSS v4 setup", "React UI setup"],
});

export default async function Installation() {
  const utils = await readFile(path.join(process.cwd(), "lib", "utils.ts"), "utf8");

  const steps = [
    {
      id: "init",
      title: "Initialize shadcn in your React or Next.js project",
      description: "Make sure Tailwind CSS is configured, then run the init command in your project root.",
      node: <Command args="init" helperText="Requires Tailwind v4+" />,
    },
    {
      id: "add-components",
      title: "Add any odiaui component, block, or template",
      description: "Install directly via the registry URL—source files are copied straight into your codebase.",
      node: <Command args="add https://odiaui.xyz/r/ai-chat-input.json" helperText="Zero lock-in" />,
    },
    {
      id: "utils",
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
      id: "dark-mode",
      title: "Enable class-based dark mode in Tailwind v4",
      description: 'Add this variant rule in app/globals.css right after @import "tailwindcss";.',
      node: (
        <Code
          lang="css"
          title="app/globals.css"
          code='@custom-variant dark (&:where(.dark, .dark *));'
        />
      ),
    },
  ];

  const toc: TocEntry[] = [
    { id: "init", label: "1. Initialize shadcn" },
    { id: "add-components", label: "2. Add components" },
    { id: "utils", label: "3. Class helper" },
    { id: "dark-mode", label: "4. Dark mode variant" },
  ];

  const markdown = [
    "# Installation",
    "",
    "Install odiaui components using the shadcn CLI:",
    "",
    "```bash",
    "npx shadcn@latest init",
    "npx shadcn@latest add https://odiaui.xyz/r/ai-chat-input.json",
    "```",
  ].join("\n");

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
    <PageWithToc
      toc={toc}
      ctaTitle="Ready to build?"
      ctaBody="Explore interactive components, full-section blocks, and production templates."
      ctaHref="/components"
      ctaLabel="Explore components"
    >
      <div className="space-y-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
          <Link href="/" className="transition-colors hover:text-fg">
            Docs
          </Link>
          <ChevronRight className="size-3.5 shrink-0 opacity-60" />
          <span className="font-medium text-fg">Installation</span>
        </nav>

        <header className="space-y-4">
          <div className="space-y-2.5">
            <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">Installation</h1>
            <p className="max-w-[640px] text-[15.5px] leading-relaxed text-muted-foreground sm:text-base">
              Every component in odiaui works with React, Tailwind CSS v4, and the shadcn CLI. Install with one command or copy the source manually.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-muted-foreground">Getting started · Tailwind CSS v4 · shadcn CLI</span>
            <CopyPageButton
              title="Installation"
              description="Install odiaui components via shadcn CLI"
              cliCommand="npx shadcn@latest init"
              markdown={markdown}
              registryUrl="/llms.txt"
            />
          </div>
        </header>

        <div className="space-y-8 pt-2">
          {steps.map((step, idx) => (
            <section key={step.id} id={step.id} className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-line bg-panel font-mono text-xs font-semibold text-fg">
                  {idx + 1}
                </span>
                <h2 className="text-lg font-semibold tracking-tight text-fg">{step.title}</h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              <div className="min-w-0 pt-1">{step.node}</div>
            </section>
          ))}
        </div>

        <Card className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-fg">Next steps</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Jump into the component library, full-section page blocks, or complete templates.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 text-xs font-medium">
              <Link
                href="/components"
                className="inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-bg transition-opacity hover:opacity-90"
              >
                <span>Components</span>
                <ArrowRight className="size-3.5" />
              </Link>
              <Link
                href="/blocks"
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-4 py-2 text-fg transition-colors hover:border-line-strong"
              >
                <span>Blocks</span>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </PageWithToc>
  );
}
