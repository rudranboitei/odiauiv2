import { expect, test } from "bun:test";
import fs from "node:fs";

const registry = JSON.parse(fs.readFileSync("registry.json", "utf8"));

test("every registered component source file has default and named exports", () => {
  const files = new Set<string>();
  for (const item of registry.items) {
    for (const file of item.files) {
      if (file.path.startsWith("registry/odiaui/components/") && file.path.endsWith(".tsx")) {
        files.add(file.path);
      }
    }
  }

  expect(files.size).toBeGreaterThan(30);
  for (const file of [...files].sort()) {
    const source = fs.readFileSync(file, "utf8");
    expect(source, `${file} is missing a default export`).toMatch(/export\s+default\b/);
    expect(source, `${file} is missing named exports`).toMatch(
      /export\s+(?:function|const)\s+\w+|export\s*\{/,
    );
  }
});

test("invoice-printer supports both default and named imports", () => {
  const source = fs.readFileSync("registry/odiaui/components/invoice-printer.tsx", "utf8");
  expect(source).toContain("export { InvoicePrinter };");
  expect(source).toContain("export default InvoicePrinter;");
});

test("inky-chat barrel exposes the default export", () => {
  const source = fs.readFileSync("registry/odiaui/components/inky/index.ts", "utf8");
  expect(source).toContain('export { default } from "./inky-chat"');
});

test("registry declares type packages and preserves lanyard ts-nocheck on install", () => {
  const signature = registry.items.find((i: any) => i.name === "signature");
  expect(signature.devDependencies).toContain("@types/opentype.js");

  const lanyard = registry.items.find((i: any) => i.name === "lanyard-id-card");
  expect(lanyard.devDependencies).toContain("@types/three");
  const file = lanyard.files.find((f: any) => f.path.endsWith("lanyard-id-card.tsx"));
  // shadcn strips leading comments from transformed files, so copy this one verbatim.
  expect(file.type).toBe("registry:file");
  expect(file.target).toBe("components/ui/lanyard-id-card.tsx");
});
