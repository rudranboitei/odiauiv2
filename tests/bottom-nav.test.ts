import { expect, test } from "bun:test";
import fs from "node:fs";

test("bottom-nav source and demo exist with exports", () => {
  const sourcePath = "registry/odiaui/components/bottom-nav.tsx";
  expect(fs.existsSync(sourcePath)).toBe(true);
  const source = fs.readFileSync(sourcePath, "utf8");
  expect(source.startsWith('"use client"')).toBe(true);
  expect(source).toContain("export interface BottomNavItem");
  expect(source).toContain("export interface BottomNavProps");
  expect(source).toContain("export function BottomNav");
  expect(source).toContain("export default BottomNav");
  expect(source).toContain('from "motion/react"');
  expect(source).not.toContain('from "@/lib/utils"');
  expect(source).toContain("clipPath");
  expect(source).toContain("polygon(");
  expect(source).toContain("Math.cos(l * Math.PI * 5)");

  const demo = fs.readFileSync("components/demos/bottom-nav-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/bottom-nav");
  expect(demo).toContain('from "next-themes"');
  expect(demo).toContain('from "react-icons/fi"');
  expect(demo).toContain("export function BottomNavDemo");
  expect(demo).toContain("export function BottomNavFullPreview");
  expect(demo).toContain("useDemoTheme");
  expect(demo).toContain("items={compactItems}");
  expect(demo).toContain("value={active}");
  expect(demo).toContain("onChange={setActive}");
  expect(demo).toContain("@max-[340px]:scale-[0.78]");
  expect(demo).toContain("<BottomNav items={navItems} speed={speed} />");
  expect(demo).toContain("[[data-catalog-card]_&]:h-full");
  expect(demo).toContain("@container");
  expect(demo).toContain("setMounted(true)");
  expect(demo).toContain("overflow-x-clip");
});

test("registry includes bottom-nav as a ui component", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "bottom-nav");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.title).toBe("Bottom Nav");
  expect(item.dependencies).toEqual(["motion"]);
  expect(item.registryDependencies).toBeUndefined();
  expect(item.files).toEqual([
    {
      path: "registry/odiaui/components/bottom-nav.tsx",
      type: "registry:ui",
    },
  ]);
});

test("lib/registry registers bottom-nav with props", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "bottom-nav"');
  expect(source).toContain('source: "components/bottom-nav.tsx"');
  expect(source).toContain('target: "components/ui/bottom-nav.tsx"');
  expect(source).toContain('deps: "motion"');
  expect(source).toContain("BottomNavDemo");
  expect(source).toContain("BottomNavFullPreview");
  expect(source).toContain("preview: <BottomNavDemo />");
  expect(source).toContain("fullPreview: <BottomNavFullPreview />");
  for (const prop of ["items", "value", "onChange", "speed", "className"]) {
    expect(source).toContain(`name: "${prop}"`);
  }
});

test("bottom-nav is grouped under Components with a New badge", () => {
  const nav = fs.readFileSync("lib/nav.ts", "utf8");
  const newSlugs = nav.match(/NEW_SLUGS = new Set\(\[([\s\S]*?)\]\)/)?.[1] ?? "";
  const textSlugs = nav.match(/TEXT_ANIMATION_SLUGS = new Set\(\[([\s\S]*?)\]\)/)?.[1] ?? "";
  expect(newSlugs).toContain('"bottom-nav"');
  expect(textSlugs).not.toContain('"bottom-nav"');
  const readme = fs.readFileSync("README.md", "utf8");
  expect(readme).toContain("### Components (`32`)");
  expect(readme).toContain("**Bottom Nav**");
  expect(readme).toContain("https://odiaui.xyz/docs/bottom-nav");
  expect(fs.readFileSync("app/(site)/components/page.tsx", "utf8")).toContain("Bottom Nav");
});

test("built registry json exists for bottom-nav", () => {
  const built = JSON.parse(fs.readFileSync("public/r/bottom-nav.json", "utf8"));
  expect(built.name).toBe("bottom-nav");
  expect(built.type).toBe("registry:ui");
  expect(built.files).toHaveLength(1);
  expect(built.files[0].path).toBe("registry/odiaui/components/bottom-nav.tsx");
  expect(built.files[0].content).toContain("export function BottomNav");
  expect(built.files[0].content).toContain("export default BottomNav");
  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "bottom-nav")).toBe(true);
});
