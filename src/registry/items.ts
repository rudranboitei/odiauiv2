export type Category = "Foundation" | "Chat" | "Interactive" | "Forms" | "AI" | "Developer" | "E-commerce" | "Blocks";
export type Kind = "component" | "block";
export type Tier = "free" | "pro";

export type Item = {
  name: string;
  title: string;
  description: string;
  category: Category;
  kind: Kind;
  tier: Tier;
  tags?: string[];
  added: string;
  /** Theme-matched GIF previews shown instead of the live demo in the docs frame. */
  preview?: { light: string; dark: string };
};

const A = "2026-12-10";
const i = (name: string, title: string, description: string, category: Category, tier: Tier, tags: string[] = []): Item => ({ name, title, description, category, kind: category === "Blocks" ? "block" : "component", tier, tags, added: A });

/**
 * Every item here ships source: src/registry/ui/<name>.tsx + src/registry/examples/<name>.tsx.
 * Everything is free for now. Set `tier: "pro"` on an item to gate it behind a license key (see README).
 */
export const items: Item[] = [
  // Foundation: the base pieces the rest build on
  i("button", "Button", "A pill button with a soft gradient. Seven variants, loading/success/error states, hover arrow, and link support.", "Foundation", "free", ["button", "base"]),
  i("card", "Card", "A card with two looks: classic, or layered with a raised panel and a bottom-only footer tray. Same markup, one prop.", "Foundation", "free", ["card", "layered", "base"]),

  // Chat: independent parts. Install one, or all with the chat-ui block.
  i("chat-sidebar", "Chat Sidebar", "History grouped by day, pinned chats, projects, search, rename and delete, plus an account menu. Drawer on phones.", "Chat", "free", ["chat", "sidebar"]),
  i("chat-input", "Chat Input", "Auto-growing message box with drag, drop and paste files, model picker, web search toggle and Send or Stop.", "Chat", "free", ["chat", "composer"]),
  i("chat-message", "Chat Message", "User and assistant messages with a collapsible reasoning row, copy, regenerate and feedback.", "Chat", "free", ["chat", "message"]),
  i("chat-markdown", "Chat Markdown", "A small markdown renderer with highlighted code blocks that survives half-streamed text.", "Chat", "free", ["chat", "markdown", "code"]),
  i("chat-header", "Chat Header", "A floating header with no bar: sidebar toggle, title and actions fade over the messages.", "Chat", "free", ["chat", "header"]),
  i("chat-welcome", "Chat Welcome", "The empty state: a heading, your input and one-tap suggestions.", "Chat", "free", ["chat", "empty-state"]),
  i("chat-mode-switcher", "Chat Mode Switcher", "A segmented control with a sliding highlight and arrow-key support.", "Chat", "free", ["chat", "tabs"]),
  i("chat-popover", "Chat Popover", "A portal menu that flips to stay on screen, with arrow keys, Escape and focus return.", "Chat", "free", ["chat", "menu"]),
  i("chat-attachment", "Chat Attachment", "A chip for an uploaded file or a connected app, with a remove button.", "Chat", "free", ["chat", "file"]),
  i("chat-logo", "Chat Logo", "The Odia signet as a component. Swap the SVG to rebrand the chat.", "Chat", "free", ["chat", "brand"]),

  // Interactive
  i("hold-to-delete", "Hold to Delete", "A destructive button that only fires after you press and hold it.", "Interactive", "free", ["confirm", "button"]),
  i("swipe-to-action", "Swipe to Action", "A list row that reveals actions when you swipe it either way.", "Interactive", "free", ["gesture", "list"]),
  i("drag-to-reorder", "Drag to Reorder", "A sortable list with a drag handle and keyboard reordering.", "Interactive", "free", ["drag", "list"]),
  i("expandable-input", "Expandable Input", "An icon that opens into a full input and folds back when empty.", "Interactive", "free", ["search", "input"]),
  i("scratch-to-reveal", "Scratch to Reveal", "A scratch-off layer over a coupon, prize or secret.", "Interactive", "free", ["canvas", "promo"]),
  i("undo-action", "Undo Action", "Optimistic actions with a countdown bar and an Undo button.", "Interactive", "free", ["toast", "undo"]),
  i("before-after-slider", "Before/After Slider", "Drag a divider to compare two versions of the same thing.", "Interactive", "free", ["compare", "media"]),
  i("animated-todo", "Animated Todo", "A checklist that strikes through and sinks completed items to the bottom.", "Interactive", "free", ["todo", "checklist", "list"]),

  // Forms
  i("file-upload-pro", "File Upload Pro", "Drop zone with type and size checks, previews, progress and retry.", "Forms", "free", ["upload", "files"]),
  i("multi-step-form", "Multi-step Form", "A stepper form with per-step validation and animated steps.", "Forms", "free", ["wizard", "form"]),
  i("otp-verification", "OTP Verification", "A one-time-code flow with verify states, shake and resend timer.", "Forms", "free", ["auth", "otp"]),
  i("conditional-form", "Conditional Form", "Describe fields as data; they appear and vanish by the answers.", "Forms", "free", ["form", "logic"]),

  // AI
  i("agent-timeline", "Agent Timeline", "Every step an agent took: tools, timings, inputs and outputs.", "AI", "free", ["agent", "trace"]),
  i("approval-gate", "Approval Gate", "A permission prompt for a risky agent action, with risk level.", "AI", "free", ["agent", "safety"]),
  i("ai-diff-viewer", "AI Diff Viewer", "Unified or split diff with accept and reject for each hunk.", "AI", "free", ["diff", "review"]),
  i("ai-artifact-viewer", "AI Artifact Viewer", "A generated artifact with preview, code, versions and download.", "AI", "free", ["artifact", "preview"]),
  i("context-meter", "Context Meter", "How full a model's context window is, split by what fills it.", "AI", "free", ["tokens", "meter"]),

  // Developer
  i("api-key-manager", "API Key Manager", "Create, reveal-once, copy, rotate and revoke API keys.", "Developer", "free", ["keys", "settings"]),
  i("json-explorer", "JSON Explorer", "A searchable, collapsible JSON tree with path copy.", "Developer", "free", ["json", "tree"]),
  i("webhook-viewer", "Webhook Viewer", "Browse webhook deliveries, inspect payloads and retry.", "Developer", "free", ["webhooks", "logs"]),
  i("deployment-timeline", "Deployment Timeline", "Builds and releases on a timeline with promote and rollback.", "Developer", "free", ["deploy", "ci"]),
  i("command-menu-pro", "Command Menu Pro", "A fuzzy, nested command menu with shortcuts and recents.", "Developer", "free", ["cmdk", "search"]),

  // E-commerce
  i("product-configurator", "Product Configurator", "Pick colour, size and extras; the price and preview follow.", "E-commerce", "free", ["product", "options"]),
  i("bundle-builder", "Bundle Builder", "Build a bundle with tiered discounts and a progress nudge.", "E-commerce", "free", ["bundle", "discount"]),
  i("subscription-selector", "Subscription Selector", "Plan, seats and billing interval with a live total.", "E-commerce", "free", ["billing", "plans"]),
  i("advanced-cart-drawer", "Advanced Cart Drawer", "A cart with quantities, promo codes, shipping goal and totals.", "E-commerce", "free", ["cart", "checkout"]),

  // Blocks: full page sections built from the components above
  {
    ...i("chat-ui", "Chat UI", "A complete chat workspace assembled from the chat-* parts. One install brings every part. Uses dummy data.", "Blocks", "free", ["chat", "ai"]),
    preview: { light: "/previews/chat-ui-light.gif", dark: "/previews/chat-ui-dark.gif" },
  },
];

export const categories: Category[] = ["Foundation", "Chat", "Interactive", "Forms", "AI", "Developer", "E-commerce", "Blocks"];

