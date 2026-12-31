import { expect, test } from "bun:test";
import fs from "node:fs";

const components = [
  {
    name: "spinner",
    file: "registry/odiaui/components/spinner.tsx",
    marker: "export function Spinner",
  },
  {
    name: "eraser-wrap",
    file: "registry/odiaui/components/eraser-wrap.tsx",
    marker: "export function EraserWrap",
  },
  {
    name: "lanyard-id-card",
    file: "registry/odiaui/components/lanyard-id-card.tsx",
    marker: "export function LanyardIdCard",
  },
  {
    name: "hold-to-delete",
    file: "registry/odiaui/components/hold-to-delete.tsx",
    marker: "export function HoldToDelete",
  },
];

test("odiaui component source files exist and export their components", () => {
  for (const component of components) {
    expect(fs.existsSync(component.file)).toBe(true);
    expect(fs.readFileSync(component.file, "utf8")).toContain(component.marker);
  }
});

test("registry includes the core odiaui components", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  for (const component of components) {
    const item = reg.items.find((i: any) => i.name === component.name);
    expect(item).toBeTruthy();
    expect(item.type).toBe("registry:ui");
    expect(item.files[0].path).toBe(component.file);
  }
});

test("built registry json exists for core components", () => {
  for (const component of components) {
    const built = JSON.parse(fs.readFileSync(`public/r/${component.name}.json`, "utf8"));
    expect(built.name).toBe(component.name);
    expect(built.files[0].content.length).toBeGreaterThan(0);
  }
});

test("removed AI, chat, and overlay components stay out of the registry", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  for (const name of [
    "ai-chat-input",
    "message",
    "bubble",
    "chat-message",
    "attachment",
    "prompt-input",
    "suggestion",
    "chat-code-block",
    "message-scroller",
    "marker",
    "reasoning",
    "tool",
    "markdown",
    "badge",
    "tabs",
    "dialog",
  ]) {
    expect(reg.items.find((i: any) => i.name === name)).toBeUndefined();
    expect(fs.existsSync(`public/r/${name}.json`)).toBe(false);
  }
});
