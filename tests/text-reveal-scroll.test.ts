import { expect, test } from "bun:test";
import fs from "node:fs";

test("text-reveal-scroll source and demo exist with exports", () => {
  const sourcePath = "registry/odiaui/components/text-reveal-scroll.tsx";
  expect(fs.existsSync(sourcePath)).toBe(true);
  const source = fs.readFileSync(sourcePath, "utf8");
  expect(source.startsWith('"use client"')).toBe(true);
  expect(source).toContain('export type RevealEffect = "fade" | "rise" | "drop" | "rotate" | "underline"');
  expect(source).toContain("export interface TextRevealScrollProps");
  expect(source).toContain("export function TextRevealScroll");
  expect(source).toContain("export default TextRevealScroll");
  expect(source).toContain('from "motion/react"');
  expect(source).not.toContain('from "@/lib/utils"');
  expect(source).toContain("useAnimationFrame");
  expect(source).toContain('className="h-[200vh]"');
  expect(source).toContain('["start 0.85", "end 0.45"]');

  const demo = fs.readFileSync("components/demos/text-reveal-scroll-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/text-reveal-scroll");
  expect(demo).toContain('from "react-icons/fi"');
  expect(demo).toContain("export function TextRevealDemo");
  expect(demo).toContain("export function TextRevealFullPreview");
  expect(demo).toContain("pin={false}");
  expect(demo).toContain("useWheelGlide");
  expect(demo).toContain("Bricolage_Grotesque");
  expect(demo).toContain("Reveal controls");
  expect(demo).toContain("Weighted scroll");
  expect(demo).toContain('"fade"');
});

test("registry includes text-reveal-scroll as a ui component", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "text-reveal-scroll");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.title).toBe("Text Reveal Scroll");
  expect(item.dependencies).toEqual(["motion"]);
  expect(item.registryDependencies).toBeUndefined();
  expect(item.files).toEqual([
    {
      path: "registry/odiaui/components/text-reveal-scroll.tsx",
      type: "registry:ui",
    },
  ]);
});

test("lib/registry registers text-reveal-scroll with props", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "text-reveal-scroll"');
  expect(source).toContain('source: "components/text-reveal-scroll.tsx"');
  expect(source).toContain('target: "components/ui/text-reveal-scroll.tsx"');
  expect(source).toContain('deps: "motion"');
  expect(source).toContain("TextRevealDemo");
  expect(source).toContain("TextRevealFullPreview");
  expect(source).toContain("preview: <TextRevealDemo />");
  expect(source).toContain("fullPreview: <TextRevealFullPreview />");
  for (const prop of ["children", "effect", "muted", "wave", "smoothness", "pin", "className"]) {
    expect(source).toContain(`name: "${prop}"`);
  }
});

test("text-reveal-scroll is grouped under Components with a New badge", () => {
  const nav = fs.readFileSync("lib/nav.ts", "utf8");
  const newSlugs = nav.match(/NEW_SLUGS = new Set\(\[([\s\S]*?)\]\)/)?.[1] ?? "";
  const textSlugs = nav.match(/TEXT_ANIMATION_SLUGS = new Set\(\[([\s\S]*?)\]\)/)?.[1] ?? "";
  expect(newSlugs).toContain('"text-reveal-scroll"');
  expect(textSlugs).not.toContain('"text-reveal-scroll"');
  expect(fs.readFileSync("README.md", "utf8")).toContain("### Components (`32`)");
});

test("built registry json exists for text-reveal-scroll", () => {
  const built = JSON.parse(fs.readFileSync("public/r/text-reveal-scroll.json", "utf8"));
  expect(built.name).toBe("text-reveal-scroll");
  expect(built.type).toBe("registry:ui");
  expect(built.files).toHaveLength(1);
  expect(built.files[0].path).toBe("registry/odiaui/components/text-reveal-scroll.tsx");
  expect(built.files[0].content).toContain("export function TextRevealScroll");
  expect(built.files[0].content).toContain("export default TextRevealScroll");
  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "text-reveal-scroll")).toBe(true);
});
