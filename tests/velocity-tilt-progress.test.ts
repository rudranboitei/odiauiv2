import { expect, test } from "bun:test";
import fs from "node:fs";

test("velocity-tilt-progress source exists and has default variant", () => {
  const src = fs.readFileSync("registry/odiaui/components/velocity-tilt-progress.tsx", "utf8");
  expect(src).toContain("export function VelocityTiltProgress");
  expect(src).toContain('variant = "tag"');
  expect(src).toContain('"use client"');
});

test("registry includes velocity-tilt-progress", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "velocity-tilt-progress");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:ui");
  expect(item.dependencies).toContain("motion");
});

test("built registry json exists for velocity-tilt-progress", () => {
  const built = JSON.parse(fs.readFileSync("public/r/velocity-tilt-progress.json", "utf8"));
  expect(built.name).toBe("velocity-tilt-progress");
  expect(built.files[0].content).toContain("VelocityTiltProgress");
});
