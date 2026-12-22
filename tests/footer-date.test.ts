import { expect, test } from "bun:test";
import fs from "node:fs";

test("splitly footer reads the copyright year on the client, not during render", () => {
  const source = fs.readFileSync("registry/odiaui/splitly/splitly-footer.tsx", "utf8");
  expect(source).toContain("year?: number");
  expect(source).toContain("setClientYear(new Date().getFullYear())");
  expect(source).toContain("const copyrightYear = year ?? clientYear");
  expect(source).not.toMatch(/©\s*\{new Date\(\)/);
});

test("other footer blocks do not call new Date() during render", () => {
  for (const file of [
    "registry/odiaui/blocks/footer-fintech/footer.tsx",
    "registry/odiaui/axon/axon-agents.tsx",
  ]) {
    const source = fs.readFileSync(file, "utf8");
    expect(source).not.toContain("new Date()");
  }
});
