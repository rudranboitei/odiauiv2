import { readFile } from "node:fs/promises";
import path from "node:path";
import { Code } from "@/components/site/code";
import { Command } from "@/components/site/install";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Installation",
  description: "How to install odiaui React components and blocks using the shadcn CLI or manual setup with Tailwind CSS.",
  path: "/docs/installation",
  keywords: ["odiaui installation", "shadcn cli", "Tailwind CSS setup"],
});

export default async function Installation() {
  const utils = await readFile(path.join(process.cwd(), "lib", "utils.ts"), "utf8");
  return (
    <div className="space-y-4 p-6 py-10">
      <h1 className="text-lg font-medium">Installation</h1>
      <p className="text-muted">You need a React project with Tailwind CSS.</p>
      <p>1. Set up shadcn.</p>
      <Command args="init" />
      <p>2. Add any component.</p>
      <Command args="add https://odiaui.xyz/r/button.json" />
      <p>Installing by hand? Add the class helper to <code>lib/utils.ts</code>.</p>
      <Code lang="bash" code="npm install clsx tailwind-merge" />
      <Code code={utils} />
      <p>For dark mode, your CSS needs this line.</p>
      <Code lang="css" code="@custom-variant dark (&:where(.dark, .dark *));" />
    </div>
  );
}
