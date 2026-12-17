import { expect, test } from "bun:test";
import fs from "node:fs";

test("rounded-carousel source exists and has default variant", () => {
  const src = fs.readFileSync("registry/odiaui/components/rounded-carousel.tsx", "utf8");
  expect(src).toContain("export function RoundedCarousel");
  expect(src).toContain('variant = "default"');
  expect(src).toContain('"use client"');
});

test("registry includes rounded-carousel", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  const item = reg.items.find((i: any) => i.name === "rounded-carousel");
  expect(item).toBeTruthy();
  expect(item.type).toBe("registry:block");
  expect(item.dependencies).toContain("motion");
});

test("built registry json exists for rounded-carousel", () => {
  const built = JSON.parse(fs.readFileSync("public/r/rounded-carousel.json", "utf8"));
  expect(built.name).toBe("rounded-carousel");
  expect(built.files[0].content).toContain("RoundedCarousel");
});
