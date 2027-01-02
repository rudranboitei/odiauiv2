import { expect, test } from "bun:test";
import fs from "node:fs";

test("hover-select source and demo exist with exports", () => {
  const sourcePath = "registry/odiaui/components/hover-select.tsx";
  expect(fs.existsSync(sourcePath)).toBe(true);
  const source = fs.readFileSync(sourcePath, "utf8");
  expect(source.startsWith('"use client"')).toBe(true);
  expect(source).toContain("export interface HoverSelectProps");
  expect(source).toContain("export function HoverSelect");
  expect(source).toContain("export default HoverSelect");
  expect(source).toContain('from "motion/react"');
  expect(source).toContain('from "@/lib/utils"');

  const demo = fs.readFileSync("components/demos/hover-select-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/hover-select");
  expect(demo).toContain("HoverSelectDemo");
  expect(demo).toContain("HoverSelectFullPreview");
});

test("registry includes hover-select as a ui component", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "hover-select");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.dependencies).toEqual(["motion"]);
  expect(item.registryDependencies).toEqual(["utils"]);
  expect(item.files).toEqual([
    {
      path: "registry/odiaui/components/hover-select.tsx",
      type: "registry:ui",
    },
  ]);
});

test("lib/registry registers hover-select with props", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "hover-select"');
  expect(source).toContain('source: "components/hover-select.tsx"');
  expect(source).toContain('target: "components/ui/hover-select.tsx"');
  expect(source).toContain('deps: "motion clsx tailwind-merge"');
  expect(source).toContain("HoverSelectDemo");
  expect(source).toContain("HoverSelectFullPreview");
  for (const prop of [
    "children",
    "trigger",
    "selected",
    "defaultSelected",
    "onSelectedChange",
    "showHandles",
    "showSize",
    "showCursor",
    "className",
  ]) {
    expect(source).toContain(`name: "${prop}"`);
  }
});

test("built registry json exists for hover-select", () => {
  const built = JSON.parse(fs.readFileSync("public/r/hover-select.json", "utf8"));
  expect(built.name).toBe("hover-select");
  expect(built.type).toBe("registry:ui");
  expect(built.files).toHaveLength(1);
  expect(built.files[0].path).toBe("registry/odiaui/components/hover-select.tsx");
  expect(built.files[0].content).toContain("export default HoverSelect");
  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "hover-select")).toBe(true);
});
