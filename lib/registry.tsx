import { Button } from "@/registry/odiaui/button";
import SignatureCard from "@/registry/odiaui/signature";

export const items = [
  {
    slug: "button", title: "Button", tags: ["Component", "shadcn"],
    text: "Pill-shaped buttons with four variants and four sizes, ready for light and dark.",
    deps: "@radix-ui/react-slot class-variance-authority clsx tailwind-merge",
    target: "components/ui/button.tsx",
    usage: `import { Button } from "@/components/ui/button"\n\n<Button variant="secondary">Connect</Button>`,
    preview: (
      <div className="flex flex-wrap justify-center gap-2">
        <Button>Create container</Button>
        <Button variant="secondary">Connect</Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="destructive">Delete</Button>
      </div>
    ),
  },
  {
    slug: "signature", title: "Signature", tags: ["Block", "Contract"],
    text: "Sign a contract in a popup: draw, undo, save signatures and accept the terms.",
    deps: "motion @hugeicons/react @hugeicons/core-free-icons @radix-ui/react-slot class-variance-authority clsx tailwind-merge",
    target: "components/signature.tsx",
    usage: `import SignatureCard from "@/components/signature"\n\n<SignatureCard onSign={(strokes) => console.log(strokes)} />`,
    preview: <SignatureCard />,
  },
];
export type Item = (typeof items)[number];
