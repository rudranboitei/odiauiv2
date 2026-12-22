import { expect, test } from "bun:test";
import fs from "node:fs";

const forbidden = (dep: string) =>
  dep.startsWith("@radix-ui/") || dep === "radix-ui" || dep.startsWith("shadcn");

test("button registry item does not depend on Radix UI or shadcn", () => {
  const registry = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const button = registry.items.find((item: any) => item.name === "button");

  expect(button).toBeTruthy();
  expect(button.dependencies).toEqual(["class-variance-authority"]);
  expect(button.registryDependencies).toEqual(["utils"]);
  expect(button.dependencies.some(forbidden)).toBe(false);
  expect(button.registryDependencies.some(forbidden)).toBe(false);
});

test("built button registry artifact does not depend on Radix UI or shadcn", () => {
  const button = JSON.parse(fs.readFileSync("public/r/button.json", "utf8"));

  expect(button.dependencies).toEqual(["class-variance-authority"]);
  expect(button.registryDependencies).toEqual(["utils"]);
  expect(button.dependencies.some(forbidden)).toBe(false);
  expect(button.registryDependencies.some(forbidden)).toBe(false);
});

test("button source renders a plain button without Radix Slot or asChild", () => {
  const source = fs.readFileSync("registry/odiaui/components/button.tsx", "utf8");

  expect(source).not.toMatch(/@radix-ui|from ["']radix-ui/);
  expect(source).not.toContain("Slot");
  expect(source).not.toContain("asChild");
  expect(source).toContain('React.ComponentProps<"button">');
});

test("button keeps its original variants, sizes and base styles", () => {
  const source = fs.readFileSync("registry/odiaui/components/button.tsx", "utf8");

  for (const token of [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4",
    "bg-neutral-900 text-white hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200",
    "border border-neutral-200 bg-white text-neutral-900 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800",
    "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800",
    "bg-red-600 text-white hover:bg-red-700",
    'size: { sm: "h-8 px-3", default: "h-10 px-5", lg: "h-12 px-7", icon: "size-10" }',
    'defaultVariants: { variant: "default", size: "default" }',
  ]) {
    expect(source).toContain(token);
  }
});
