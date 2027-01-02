import { expect, test } from "bun:test";
import fs from "node:fs";

test("gravity-play source files and demo exist with exports", () => {
  const sourcePath = "registry/odiaui/components/gravity-play/GravityPlay.tsx";
  expect(fs.existsSync(sourcePath)).toBe(true);
  const source = fs.readFileSync(sourcePath, "utf8");
  expect(source.startsWith('"use client"')).toBe(true);
  expect(source).toContain("export function GravityPlay");
  expect(source).toContain("export default GravityPlay;");
  expect(source).toContain('from "./flowers"');
  expect(source).toContain('from "matter-js"');
  expect(source).toContain('from "motion/react"');

  const flowers = fs.readFileSync("registry/odiaui/components/gravity-play/flowers.ts", "utf8");
  expect(flowers).toContain("export const FLOWER_NAMES");
  expect(flowers).toContain("export function paintFlower");

  const demo = fs.readFileSync("components/demos/gravity-play-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/gravity-play/GravityPlay");
  expect(demo).toContain("GravityPlayDemo");
  expect(demo).toContain("GravityPlayFullPreview");
});

test("registry includes gravity-play with matter-js and motion", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "gravity-play");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.dependencies).toEqual(["matter-js", "motion"]);
  expect(item.devDependencies).toEqual(["@types/matter-js"]);
  expect(item.files).toEqual([
    {
      path: "registry/odiaui/components/gravity-play/GravityPlay.tsx",
      type: "registry:component",
      target: "components/gravity-play/GravityPlay.tsx",
    },
    {
      path: "registry/odiaui/components/gravity-play/flowers.ts",
      type: "registry:component",
      target: "components/gravity-play/flowers.ts",
    },
  ]);
});

test("lib/registry registers gravity-play with props", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "gravity-play"');
  expect(source).toContain('source: "components/gravity-play/GravityPlay.tsx"');
  expect(source).toContain('"components/gravity-play/flowers.ts"');
  expect(source).toContain('target: "components/gravity-play/"');
  expect(source).toContain('deps: "matter-js motion"');
  expect(source).toContain("GravityPlayDemo");
  expect(source).toContain("GravityPlayFullPreview");
  for (const prop of ["variant", "tone", "items", "className"]) {
    expect(source).toContain(`name: "${prop}"`);
  }
});

test("built registry json exists for gravity-play", () => {
  const built = JSON.parse(fs.readFileSync("public/r/gravity-play.json", "utf8"));
  expect(built.name).toBe("gravity-play");
  expect(built.type).toBe("registry:ui");
  expect(built.files).toHaveLength(2);
  expect(built.files[0].content).toContain("export default GravityPlay;");
  expect(built.files[1].content).toContain("export function paintFlower");
  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "gravity-play")).toBe(true);
});
