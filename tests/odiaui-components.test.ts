import { expect, test } from "bun:test";
import fs from "node:fs";

const components = [
  {
    name: "ai-chat-input",
    file: "registry/odiaui/components/ai-chat-input.tsx",
    marker: "export function AIChatInput",
  },
  {
    name: "chat-message",
    file: "registry/odiaui/components/chat-message.tsx",
    marker: "export function ChatMessage",
  },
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
    name: "message",
    file: "registry/odiaui/components/message.tsx",
    marker: "export function ChatThread",
  },
];

test("odiaui component source files exist and export their components", () => {
  for (const component of components) {
    expect(fs.existsSync(component.file)).toBe(true);
    expect(fs.readFileSync(component.file, "utf8")).toContain(component.marker);
  }
});

test("registry includes ai-chat-input and spinner", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  for (const component of components) {
    const item = reg.items.find((i: any) => i.name === component.name);
    expect(item).toBeTruthy();
    expect(item.type).toBe("registry:ui");
    expect(item.files[0].path).toBe(component.file);
  }

  for (const name of ["ai-chat-input", "message"]) {
    const item = reg.items.find((i: any) => i.name === name);
    expect(item.dependencies).toContain("@base-ui/react");
  }
});

test("built registry json exists for new components", () => {
  for (const component of components) {
    const built = JSON.parse(fs.readFileSync(`public/r/${component.name}.json`, "utf8"));
    expect(built.name).toBe(component.name);
    expect(built.files[0].content.length).toBeGreaterThan(0);
  }
});

test("chat-message has no dependency on the removed chat component", () => {
  const reg = JSON.parse(fs.readFileSync("registry.json", "utf8"));
  expect(reg.items.find((i: any) => i.name === "chat")).toBeUndefined();

  const item = reg.items.find((i: any) => i.name === "chat-message");
  expect(item).toBeTruthy();
  expect(item.registryDependencies).toContain("https://odiaui.xyz/r/bubble.json");
  expect(item.registryDependencies.some((dep: string) => dep.endsWith("/chat.json"))).toBe(false);

  const source = fs.readFileSync("registry/odiaui/components/chat-message.tsx", "utf8");
  expect(source).toContain('from "@/components/ui/bubble"');
  expect(source).not.toMatch(/components\/ui\/chat["']/);
  expect(source).not.toMatch(/from ["']\.\/chat["']/);
});
