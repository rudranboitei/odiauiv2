import { expect, test } from "bun:test";
import fs from "node:fs";

test("dynamic-navbar source and demo exist with exports", () => {
  const sourcePath = "registry/odiaui/components/dynamic-navbar.tsx";
  expect(fs.existsSync(sourcePath)).toBe(true);
  const source = fs.readFileSync(sourcePath, "utf8");
  expect(source.startsWith('"use client";')).toBe(true);
  expect(source).toContain("export type NavItem");
  expect(source).toContain("export function DynamicNavbar");
  expect(source).toContain("export default DynamicNavbar;");
  expect(source).toContain('from "motion/react"');
  expect(source).toContain('from "@/lib/utils"');

  const demo = fs.readFileSync("components/demos/dynamic-navbar-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/dynamic-navbar");
  expect(demo).toContain("DynamicNavbarDemo");
  expect(demo).toContain("DynamicNavbarFullPreview");
});

test("registry includes dynamic-navbar as a ui component", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "dynamic-navbar");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.dependencies).toEqual(["motion"]);
  expect(item.registryDependencies).toEqual(["utils"]);
  expect(item.files).toEqual([
    {
      path: "registry/odiaui/components/dynamic-navbar.tsx",
      type: "registry:ui",
    },
  ]);
});

test("lib/registry registers dynamic-navbar with props", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "dynamic-navbar"');
  expect(source).toContain('source: "components/dynamic-navbar.tsx"');
  expect(source).toContain('target: "components/ui/dynamic-navbar.tsx"');
  expect(source).toContain('deps: "motion clsx tailwind-merge"');
  expect(source).toContain("DynamicNavbarDemo");
  expect(source).toContain("DynamicNavbarFullPreview");
  for (const prop of ["items", "action", "logo", "glassAtTop", "className"]) {
    expect(source).toContain(`name: "${prop}"`);
  }
});

test("built registry json exists for dynamic-navbar", () => {
  const built = JSON.parse(fs.readFileSync("public/r/dynamic-navbar.json", "utf8"));
  expect(built.name).toBe("dynamic-navbar");
  expect(built.type).toBe("registry:ui");
  expect(built.files).toHaveLength(1);
  expect(built.files[0].path).toBe("registry/odiaui/components/dynamic-navbar.tsx");
  expect(built.files[0].content).toContain("export default DynamicNavbar;");
  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "dynamic-navbar")).toBe(true);
});
