import { expect, test } from "bun:test";
import fs from "node:fs";

const animations = [
  { name: "depth-reveal", component: "DepthReveal", deps: ["motion"] },
  { name: "glyph-cascade", component: "GlyphCascade", deps: ["motion"] },
  { name: "glyph-shuffle", component: "GlyphShuffle", deps: [] },
  { name: "kinetic-type", component: "KineticType", deps: ["motion"] },
  { name: "line-cascade", component: "LineCascade", deps: ["motion"] },
  { name: "liquid-morph", component: "LiquidMorph", deps: [] },
  { name: "magnetic-letters", component: "MagneticLetters", deps: [] },
  { name: "perspective-flip", component: "PerspectiveFlip", deps: ["motion"] },
  { name: "pixel-dissolve", component: "PixelDissolve", deps: [] },
];

test("text animation source files exist and export their components", () => {
  const shared = "registry/odiaui/components/text-animations/chars.tsx";
  expect(fs.existsSync(shared)).toBe(true);
  expect(fs.readFileSync(shared, "utf8")).toContain("export function Chars");

  for (const animation of animations) {
    const file = `registry/odiaui/components/text-animations/${animation.name}.tsx`;
    expect(fs.existsSync(file)).toBe(true);
    const source = fs.readFileSync(file, "utf8");
    expect(source).toContain(`export function ${animation.component}`);
    expect(source).toContain('from "./chars"');
  }
});

test("registry includes all text animations and the shared core", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));

  const core = reg.items.find((i: any) => i.name === "text-animations-core");
  expect(core).toBeTruthy();
  expect(core.files[0].path).toBe("registry/odiaui/components/text-animations/chars.tsx");
  expect(core.files[0].target).toBe("components/text-animations/chars.tsx");

  for (const animation of animations) {
    const item = reg.items.find((i: any) => i.name === animation.name);
    expect(item).toBeTruthy();
    expect(item.type).toBe("registry:ui");
    expect(item.files[0].path).toBe(`registry/odiaui/components/text-animations/${animation.name}.tsx`);
    expect(item.files[0].target).toBe(`components/text-animations/${animation.name}.tsx`);
    expect(item.registryDependencies).toContain("https://odiaui.xyz/r/text-animations-core.json");
    expect(item.dependencies ?? []).toEqual(animation.deps);
  }
});

test("built registry json exists for all text animations", () => {
  for (const name of ["text-animations-core", ...animations.map((a) => a.name)]) {
    const built = JSON.parse(fs.readFileSync(`public/r/${name}.json`, "utf8"));
    expect(built.name).toBe(name);
    expect(built.files[0].content.length).toBeGreaterThan(0);
  }
});
