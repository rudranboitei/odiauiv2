"use client";

import { CodeBlock } from "@/registry/odiaui/components/chat-code-block";

const code = `export function greet(name: string) {
  return \`Namaskar, \${name}\`
}

console.log(greet("Rudra"))`;

export function CodeBlockDemo() {
  return <CodeBlock title="greet.ts" code={code} showLineNumbers className="max-w-md" />;
}
