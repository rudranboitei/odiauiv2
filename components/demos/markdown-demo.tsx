"use client";

import { Markdown } from "@/registry/odiaui/components/markdown";

const content = `## Why the build failed

A **font request** was blocked, so your *code* is fine. See the [Next.js docs](https://nextjs.org/docs).

1. Check your network
2. Run \`bun run build\` again

- Self-host the font if it keeps failing

\`\`\`bash
bun run build
\`\`\``;

export function MarkdownDemo() {
  return <Markdown content={content} className="max-w-md text-sm leading-relaxed" />;
}
