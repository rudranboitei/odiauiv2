import { expect, test } from "bun:test";
import fs from "node:fs";

test("hold-to-delete source exists and defaults to icon variant", () => {
  const src = fs.readFileSync("registry/odiaui/components/hold-to-delete.tsx", "utf8");
  expect(src).toContain('export function HoldToDelete');
  expect(src).toContain('variant = "icon"');
  expect(src).toContain('"use client"');
  // no pixel as default
  expect(src).not.toContain('variant = "pixel"');
});

test("registry.json includes hold-to-delete", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "hold-to-delete");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.dependencies).toContain("motion");
});

test("built registry json exists", () => {
  const built = JSON.parse(fs.readFileSync("public/r/hold-to-delete.json", "utf8"));
  expect(built.name).toBe("hold-to-delete");
  expect(built.files[0].content).toContain("HoldToDelete");
});

test("all registry components expose variant prop", () => {
  for (const name of ["button.tsx", "signature.tsx", "segment-dock.tsx", "hold-to-delete.tsx"]) {
    const src = fs.readFileSync(`registry/odiaui/components/${name}`, "utf8");
    expect(src.toLowerCase()).toContain("variant");
  }
});
