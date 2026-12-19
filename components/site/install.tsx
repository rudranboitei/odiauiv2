import { Code } from "./code";
import { Tabs } from "./tabs";

const runners = [
  ["pnpm", "pnpm dlx"],
  ["npm", "npx"],
  ["yarn", "yarn dlx"],
  ["bun", "bunx --bun"],
];

export function Command({ args }: { args: string }) {
  return (
    <Tabs
      className="mb-3"
      tabs={runners.map(([label, run]) => ({
        label,
        node: <Code lang="bash" title={label} code={`${run} shadcn@latest ${args}`} />,
      }))}
    />
  );
}
