import { Button } from "@/registry/odiaui/button";
import SignatureCard from "@/registry/odiaui/signature";
import { SegmentDockDemo } from "@/components/segment-dock-demo";
import { HoldToDeleteDemo } from "@/components/hold-to-delete-demo";
import { RoundedCarouselDemo } from "@/components/rounded-carousel-demo";
import { VelocityTiltProgressDemo } from "@/components/velocity-tilt-progress-demo";
import { HeroFintechDemo } from "@/components/hero-fintech-demo";

export const items = [
  {
    slug: "button", title: "Button", category: "component" as const, tags: ["Component", "shadcn"],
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
    props: [
      { name: "variant", type: '"default" | "secondary" | "ghost" | "destructive"', default: '"default"', desc: "Visual style." },
      { name: "size", type: '"sm" | "default" | "lg" | "icon"', default: '"default"', desc: "Button size." },
      { name: "asChild", type: "boolean", default: "false", desc: "Render as the child element using Radix Slot." },
    ],
  },
  {
    slug: "signature", title: "Signature", category: "component" as const, tags: ["Component", "Contract"],
    text: "Sign a contract in a popup: draw, undo, save signatures and accept the terms.",
    deps: "motion @hugeicons/react @hugeicons/core-free-icons @radix-ui/react-slot class-variance-authority clsx tailwind-merge",
    target: "components/signature.tsx",
    usage: `import SignatureCard from "@/components/signature"\n\n<SignatureCard onSign={(strokes) => console.log(strokes)} />`,
    preview: <SignatureCard />,
    props: [
      { name: "onSign", type: "(strokes: string[]) => void", default: "—", desc: "Called when the signature is confirmed." },
      { name: "variant", type: '"default" | "simple"', default: '"default"', desc: '"default" shows saved-signature controls; "simple" hides them.' },
    ],
  },
  {
    slug: "segment-dock", title: "Segment Dock", category: "component" as const, tags: ["Component", "Navigation"],
    text: "A floating pill that tracks reading progress across sections and expands into a jump menu.",
    deps: "motion clsx tailwind-merge",
    target: "components/segment-dock.tsx",
    usage: `import { SegmentDock } from "@/components/segment-dock"\n\nconst sections = [\n  { id: "why", title: "Why motion matters" },\n  { id: "feedback", title: "Feedback loops" },\n]\n\n<SegmentDock sections={sections} />`,
    preview: <SegmentDockDemo />,
    props: [
      { name: "sections", type: "{ id: string; title: string }[]", default: "—", desc: "Headings in document order. id must match an element id." },
      { name: "introLabel", type: "string | false", default: '"Intro"', desc: "Label for content above the first heading. Pass false to omit." },
      { name: "containerRef", type: "React.RefObject<HTMLElement | null>", default: "—", desc: "Scrolling element. Defaults to the window." },
      { name: "showAfter", type: "number", default: "40", desc: "Pixels scrolled before the dock appears." },
      { name: "scrollOffset", type: "number", default: "40", desc: "Space left above a heading after jumping to it." },
      { name: "variant", type: '"dark" | "light"', default: '"dark"', desc: "Visual style." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root." },
    ],
  },
  {
    slug: "hold-to-delete", title: "Hold to Delete", category: "component" as const, tags: ["Component", "Button"],
    text: "A press-and-hold delete button with progress, error shake, and undo. Default variant is icon (neutral).",
    deps: "motion clsx tailwind-merge",
    target: "components/ui/hold-to-delete.tsx",
    usage: `import { HoldToDelete } from "@/components/ui/hold-to-delete"\n\n<HoldToDelete\n  onConfirm={async () => {\n    await deleteItem()\n  }}\n  onUndo={async () => {\n    await restoreItem()\n  }}\n/>`,
    preview: <HoldToDeleteDemo />,
    props: [
      { name: "onConfirm", type: "() => void | Promise<void>", default: "—", desc: "Called when the hold completes. Reject to show the error state." },
      { name: "onUndo", type: "() => void | Promise<void>", default: "—", desc: "If provided, shows an Undo action after delete." },
      { name: "holdDuration", type: "number", default: "1200", desc: "How long the user must hold, in ms." },
      { name: "variant", type: '"icon" | "pixel"', default: '"icon"', desc: 'Visual style. "icon" is the neutral default; "pixel" is the playful creature.' },
      { name: "width", type: "number", default: "208", desc: "Pill width in px (height is fixed at 52)." },
      { name: "disabled", type: "boolean", default: "false", desc: "Disables the button." },
      { name: "label", type: "string", default: '"Hold to delete"', desc: "Idle label." },
      { name: "hintLabel", type: "string", default: '"Press and hold"', desc: "Label shown on a quick tap." },
      { name: "errorLabel", type: "string", default: '"Failed. Try again"', desc: "Label shown when confirm rejects." },
      { name: "deletedLabel", type: "string", default: '"Deleted"', desc: "Label shown after success." },
      { name: "undoLabel", type: "string", default: '"Undo"', desc: "Undo button label." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the root." },
    ],
  },
  {
    slug: "rounded-carousel", title: "Rounded Carousel", category: "component" as const, tags: ["Component", "Carousel"],
    text: "A draggable, auto-playing image carousel with rounded cards, depth, and a soft intro.",
    deps: "motion clsx tailwind-merge",
    target: "components/rounded-carousel.tsx",
    usage: `import { RoundedCarousel } from "@/components/rounded-carousel"

const slides = [
  {
    image: "https://picsum.photos/seed/amber/800/1200",
    title: "Built for every hour of the day",
    text: "One calm place to see what matters and act on it, morning or midnight.",
  },
  { image: "https://picsum.photos/seed/harbor/800/1200", alt: "Harbor" },
  { image: "https://picsum.photos/seed/forest/800/1200", alt: "Forest" },
]

export default function Demo() {
  return <RoundedCarousel slides={slides} className="py-10" />
}`,
    preview: <RoundedCarouselDemo />,
    props: [
      { name: "slides", type: "{ image: string; alt?: string; title?: string; text?: string }[]", default: "—", desc: "Slides to display." },
      { name: "autoPlay", type: "boolean", default: "true", desc: "Automatically advance slides." },
      { name: "delay", type: "number", default: "3000", desc: "Autoplay delay in ms." },
      { name: "label", type: "string", default: '"Featured"', desc: "Accessible carousel label." },
      { name: "variant", type: '"default" | "minimal"', default: '"default"', desc: '"default" shows the next button; "minimal" hides it (drag/keyboard still work).' },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root." },
    ],
  },
  {
    slug: "velocity-tilt-progress", title: "Velocity Tilt Progress", category: "component" as const, tags: ["Component", "Progress"],
    text: "A progress bar that tilts with motion velocity. Comes in tag and slats variants.",
    deps: "motion clsx tailwind-merge",
    target: "components/ui/velocity-tilt-progress.tsx",
    usage: `import { VelocityTiltProgress } from "@/components/ui/velocity-tilt-progress"

const [value, setValue] = useState(42)

<VelocityTiltProgress value={value} onValueChange={setValue} variant="tag" label="Progress" />`,
    preview: <VelocityTiltProgressDemo />,
    props: [
      { name: "value", type: "number", default: "—", desc: "Progress value from 0 to 100." },
      { name: "variant", type: '"tag" | "slats"', default: '"tag"', desc: "Visual style." },
      { name: "label", type: "string", default: '"Progress"', desc: "Accessible label for the progressbar." },
      { name: "onValueChange", type: "(value: number) => void", default: "—", desc: "When provided, enables dragging the bar to change value." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root." },
    ],
  },
  {
    slug: "hero-fintech", title: "Hero Fintech", category: "block" as const, tags: ["Block", "Hero"],
    text: "A fintech landing hero with animated badge, headline, store buttons, and a floating phone mockup.",
    deps: "motion clsx tailwind-merge",
    target: "components/hero-fintech/",
    usage: `import { Hero } from "@/components/hero-fintech/hero"
import { SiteHeader } from "@/components/hero-fintech/site-header"
import { LogoSlider } from "@/components/hero-fintech/logo-slider"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <Hero />
      <LogoSlider />
    </>
  )
}`,
    preview: <HeroFintechDemo />,
    props: [
      { name: "badge", type: "string", default: '"Dunepay 2.0 launching soon"', desc: "Badge text above the headline." },
      { name: "title", type: "string", default: '"Run your business calmly, pay faster always"', desc: "Main headline." },
      { name: "description", type: "string", default: '"Send invoices, split payroll..."', desc: "Supporting paragraph." },
      { name: "variant", type: '"default" | "simple"', default: '"default"', desc: '"default" shows the full hero with phone stage; "simple" shows headline and CTA only.' },
    ],
  },
];
export type Item = (typeof items)[number];
export const componentItems = items.filter((item) => item.category === "component");
export const blockItems = items.filter((item) => item.category === "block");
