import { expect, test } from "bun:test";
import fs from "node:fs";

test("before-after-slider source and demo exist with exports", () => {
  const sourcePath = "registry/odiaui/components/before-after-slider.tsx";
  expect(fs.existsSync(sourcePath)).toBe(true);
  const source = fs.readFileSync(sourcePath, "utf8");
  expect(source.startsWith('"use client";')).toBe(true);
  expect(source).toContain("export type BeforeAfterSliderProps");
  expect(source).toContain("export function BeforeAfterSlider");
  expect(source).toContain("export default BeforeAfterSlider;");
  expect(source).toContain('from "motion/react"');
  expect(source).toContain('from "@/lib/utils"');

  const demo = fs.readFileSync("components/demos/before-after-slider-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/before-after-slider");
  expect(demo).toContain("BeforeAfterSliderDemo");
});

test("registry includes before-after-slider as a ui component", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "before-after-slider");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.dependencies).toEqual(["motion"]);
  expect(item.registryDependencies).toEqual(["utils"]);
  expect(item.files).toEqual([
    {
      path: "registry/odiaui/components/before-after-slider.tsx",
      type: "registry:ui",
    },
  ]);
});

test("lib/registry registers before-after-slider with props", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "before-after-slider"');
  expect(source).toContain('source: "components/before-after-slider.tsx"');
  expect(source).toContain('target: "components/ui/before-after-slider.tsx"');
  expect(source).toContain('deps: "motion clsx tailwind-merge"');
  expect(source).toContain("BeforeAfterSliderDemo");
  for (const prop of ["before", "after", "beforeLabel", "afterLabel", "className"]) {
    expect(source).toContain(`name: "${prop}"`);
  }
});

test("built registry json exists for before-after-slider", () => {
  const built = JSON.parse(fs.readFileSync("public/r/before-after-slider.json", "utf8"));
  expect(built.name).toBe("before-after-slider");
  expect(built.type).toBe("registry:ui");
  expect(built.files).toHaveLength(1);
  expect(built.files[0].path).toBe("registry/odiaui/components/before-after-slider.tsx");
  expect(built.files[0].content).toContain("export default BeforeAfterSlider;");
  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "before-after-slider")).toBe(true);
});
