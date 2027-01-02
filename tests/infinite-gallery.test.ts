import { expect, test } from "bun:test";
import fs from "node:fs";

test("infinite-gallery source files exist and export the component", () => {
  const sourcePath = "registry/odiaui/components/infinite-gallery/InfiniteGallery.tsx";
  expect(fs.existsSync(sourcePath)).toBe(true);
  const source = fs.readFileSync(sourcePath, "utf8");
  expect(source.startsWith('"use client";')).toBe(true);
  expect(source).toContain("export const InfiniteGallery");
  expect(source).toContain("export default InfiniteGallery;");
  expect(source).toContain('from "./gallery-engine"');
  expect(source).toContain('import "./infinite-gallery.css"');

  for (const file of ["gallery-engine.ts", "infinite-gallery.css"]) {
    expect(fs.existsSync(`registry/odiaui/components/infinite-gallery/${file}`)).toBe(true);
  }
  const engine = fs.readFileSync("registry/odiaui/components/infinite-gallery/gallery-engine.ts", "utf8");
  expect(engine).toContain("export class GalleryEngine");
  expect(engine).toContain("export const VARIANTS");

  const demo = fs.readFileSync("components/demos/infinite-gallery-demo.tsx", "utf8");
  expect(demo).toContain("@/registry/odiaui/components/infinite-gallery/InfiniteGallery");
  expect(demo).toContain("InfiniteGalleryDemo");
  expect(demo).toContain("InfiniteGalleryFullPreview");
});

test("registry includes infinite-gallery as a ui component installed into its own folder", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "infinite-gallery");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.files).toEqual([
    {
      path: "registry/odiaui/components/infinite-gallery/InfiniteGallery.tsx",
      type: "registry:component",
      target: "components/infinite-gallery/InfiniteGallery.tsx",
    },
    {
      path: "registry/odiaui/components/infinite-gallery/gallery-engine.ts",
      type: "registry:component",
      target: "components/infinite-gallery/gallery-engine.ts",
    },
    {
      path: "registry/odiaui/components/infinite-gallery/infinite-gallery.css",
      type: "registry:file",
      target: "components/infinite-gallery/infinite-gallery.css",
    },
  ]);
});

test("lib/registry registers infinite-gallery", () => {
  const source = fs.readFileSync("lib/registry.tsx", "utf8");
  expect(source).toContain('slug: "infinite-gallery"');
  expect(source).toContain('source: "components/infinite-gallery/InfiniteGallery.tsx"');
  expect(source).toContain('"components/infinite-gallery/gallery-engine.ts"');
  expect(source).toContain('"components/infinite-gallery/infinite-gallery.css"');
  expect(source).toContain("InfiniteGalleryDemo");
  expect(source).toContain("InfiniteGalleryFullPreview");
});

test("built registry json exists for infinite-gallery", () => {
  const built = JSON.parse(fs.readFileSync("public/r/infinite-gallery.json", "utf8"));
  expect(built.name).toBe("infinite-gallery");
  expect(built.type).toBe("registry:ui");
  expect(built.files).toHaveLength(3);
  expect(built.files[0].content).toContain("export default InfiniteGallery;");
  expect(built.files[1].content).toContain("export class GalleryEngine");
  expect(built.files[2].content).toContain(".ig canvas");
  const bundled = JSON.parse(fs.readFileSync("public/r/registry.json", "utf8"));
  expect(bundled.items.some((item: any) => item.name === "infinite-gallery")).toBe(true);
});
