import { expect, test } from "bun:test";
import fs from "node:fs";

test("word-reveal source and demo exist with exports", () => {
  const sourcePath = "registry/odiaui/components/word-reveal.tsx";
  expect(fs.existsSync(sourcePath)).toBe(true);
  const source = fs.readFileSync(sourcePath, "utf8");
  expect(source.startsWith('"use client";')).toBe(true);
  expect(source).toContain("export type RevealMedia");
  expect(source).toContain("export type WordRevealVariant");
  expect(source).toContain("export function WordReveal");
  expect(source).toContain("export default WordReveal;");
  expect(source).toContain('from "motion/react"');

  const demo = fs.readFileSync("components/demos/word-reveal-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/word-reveal");
  expect(demo).toContain("WordRevealDemo");
  expect(demo).toContain("WordRevealFullPreview");
});

test("registry includes word-reveal as a ui component", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "word-reveal");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.dependencies).toEqual(["motion"]);
  expect(item.files).toEqual([
    {
      path: "registry/odiaui/components/word-reveal.tsx",
      type: "registry:ui",
    },
  ]);
});

test("lib/registry registers word-reveal with props", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "word-reveal"');
  expect(source).toContain('source: "components/word-reveal.tsx"');
  expect(source).toContain('target: "components/ui/word-reveal.tsx"');
  expect(source).toContain('deps: "motion"');
  expect(source).toContain("WordRevealDemo");
  expect(source).toContain("WordRevealFullPreview");
  for (const prop of ["text", "media", "variant", "className", "renderImage"]) {
    expect(source).toContain(`name: "${prop}"`);
  }
});

test("built registry json exists for word-reveal", () => {
  const built = JSON.parse(fs.readFileSync("public/r/word-reveal.json", "utf8"));
  expect(built.name).toBe("word-reveal");
  expect(built.type).toBe("registry:ui");
  expect(built.files).toHaveLength(1);
  expect(built.files[0].path).toBe("registry/odiaui/components/word-reveal.tsx");
  expect(built.files[0].content).toContain("export default WordReveal;");
  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "word-reveal")).toBe(true);
});
