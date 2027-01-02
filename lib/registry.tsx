import type { ReactNode } from "react";
import { Button } from "@/registry/odiaui/components/button";
import { CurvedCarousel } from "@/registry/odiaui/components/curved-carousel";
import { Hero } from "@/registry/odiaui/blocks/hero-fintech/hero";
import { PortfolioHero } from "@/registry/odiaui/blocks/portfolio-hero/portfolio-hero";
import { ExpandingHero } from "@/registry/odiaui/blocks/expanding-hero/expanding-hero";
import { ShrinkingHero } from "@/registry/odiaui/blocks/shrinking-hero/shrinking-hero";
import { SplitlyHero } from "@/registry/odiaui/splitly/splitly-hero";
import { SplitlyHowItWorks } from "@/registry/odiaui/splitly/splitly-how-it-works";
import { SplitlyInsideApp } from "@/registry/odiaui/splitly/splitly-inside-app";
import { SplitlyFaq } from "@/registry/odiaui/splitly/splitly-faq";
import { SplitlyFeatures } from "@/registry/odiaui/splitly/splitly-features";
import { SplitlyFooter } from "@/registry/odiaui/splitly/splitly-footer";
import { LogoSlider } from "@/registry/odiaui/blocks/hero-fintech/logo-slider";
import { SiteHeader } from "@/registry/odiaui/blocks/hero-fintech/site-header";
import { Features, FeatureOrbit } from "@/registry/odiaui/blocks/features-fintech/features";
import { Pricing } from "@/registry/odiaui/blocks/pricing-fintech/pricing";
import { Faq } from "@/registry/odiaui/blocks/faq-fintech/faq";
import { Cta } from "@/registry/odiaui/blocks/cta-fintech/cta";
import { Footer } from "@/registry/odiaui/blocks/footer-fintech/footer";
import { FintechLandingTemplate } from "@/registry/odiaui/templates/fintech-landing/page";
import { SplitlyLandingTemplate } from "@/registry/odiaui/templates/splitly-landing/page";
import { AxonAgentsTemplate } from "@/registry/odiaui/templates/axon-agents/page";
import { GaneshGlassHouseTemplate } from "@/registry/odiaui/templates/ganesh-glass-house/page";
import { SegmentDockDemo } from "@/components/demos/segment-dock-demo";
import { HoldToDeleteDemo } from "@/components/demos/hold-to-delete-demo";
import { RoundedCarouselDemo } from "@/components/demos/rounded-carousel-demo";
import { CurvedCarouselDemo } from "@/components/demos/curved-carousel-demo";
import { InfiniteGalleryDemo, InfiniteGalleryFullPreview } from "@/components/demos/infinite-gallery-demo";
import { OdaiuiGalleryDemo, OdaiuiGalleryFullPreview } from "@/components/demos/odaiui-gallery-demo";
import { BeforeAfterSliderDemo } from "@/components/demos/before-after-slider-demo";
import { GravityPlayDemo, GravityPlayFullPreview } from "@/components/demos/gravity-play-demo";
import { WordRevealDemo, WordRevealFullPreview } from "@/components/demos/word-reveal-demo";
import { TextRevealDemo, TextRevealFullPreview } from "@/components/demos/text-reveal-scroll-demo";
import { BottomNavDemo, BottomNavFullPreview } from "@/components/demos/bottom-nav-demo";
import { HoverSelectDemo, HoverSelectFullPreview } from "@/components/demos/hover-select-demo";
import { SignatureDemo } from "@/components/demos/signature-demo";
import { SignaturePreloaderDemo } from "@/components/demos/signature-preloader-demo";
import { DynamicNavbarDemo, DynamicNavbarFullPreview } from "@/components/demos/dynamic-navbar-demo";
import { LogoIntroDemo, LogoIntroFullPreview } from "@/components/demos/logo-intro-demo";
import { VelocityTiltProgressDemo } from "@/components/demos/velocity-tilt-progress-demo";
import { SpinnerDemo } from "@/components/demos/spinner-demo";
import { ConfettiButtonDemo } from "@/components/demos/confetti-button-demo";
import { InvoicePrinterDemo } from "@/components/demos/invoice-printer-demo";
import { LanyardIdCardDemo } from "@/components/demos/lanyard-id-card-demo";
import { EraserWrapDemo } from "@/components/demos/eraser-wrap-demo";
import { HeroFintechDemo } from "@/components/demos/hero-fintech-demo";
import { PortfolioHeroDemo } from "@/components/demos/portfolio-hero-demo";
import { ExpandingHeroDemo } from "@/components/demos/expanding-hero-demo";
import { ShrinkingHeroDemo } from "@/components/demos/shrinking-hero-demo";
import { SplitlyHeroDemo } from "@/components/demos/splitly-hero-demo";
import { SplitlyHowItWorksDemo } from "@/components/demos/splitly-how-it-works-demo";
import { SplitlyInsideAppDemo } from "@/components/demos/splitly-inside-app-demo";
import { SplitlyFaqDemo } from "@/components/demos/splitly-faq-demo";
import { SplitlyFeaturesDemo } from "@/components/demos/splitly-features-demo";
import { SplitlyFooterDemo } from "@/components/demos/splitly-footer-demo";
import { SplitlyTemplateDemo } from "@/components/demos/splitly-template-demo";
import { AxonTemplateDemo } from "@/components/demos/axon-template-demo";
import { GaneshGlassHouseTemplateDemo } from "@/components/demos/ganesh-glass-house-template-demo";
import { FeaturesFintechDemo } from "@/components/demos/features-fintech-demo";
import { PricingFintechDemo } from "@/components/demos/pricing-fintech-demo";
import { FaqFintechDemo } from "@/components/demos/faq-fintech-demo";
import { CtaFintechDemo } from "@/components/demos/cta-fintech-demo";
import { FooterFintechDemo } from "@/components/demos/footer-fintech-demo";
import { FintechTemplateDemo } from "@/components/demos/fintech-template-demo";
import { DepthRevealDemo } from "@/components/demos/depth-reveal-demo";
import { GlyphCascadeDemo } from "@/components/demos/glyph-cascade-demo";
import { GlyphShuffleDemo } from "@/components/demos/glyph-shuffle-demo";
import { KineticTypeDemo } from "@/components/demos/kinetic-type-demo";
import { LineCascadeDemo } from "@/components/demos/line-cascade-demo";
import { LiquidMorphDemo } from "@/components/demos/liquid-morph-demo";
import { MagneticLettersDemo } from "@/components/demos/magnetic-letters-demo";
import { PerspectiveFlipDemo } from "@/components/demos/perspective-flip-demo";
import { PixelDissolveDemo } from "@/components/demos/pixel-dissolve-demo";
import { ToastDemo } from "@/components/demos/toast-demo";
import { PopularFintechDemo } from "@/components/demos/popular-fintech-demo";
import { HowItWorksFintechDemo } from "@/components/demos/how-it-works-fintech-demo";
import { DevelopersFintechDemo } from "@/components/demos/developers-fintech-demo";
import { TestimonialsFintechDemo } from "@/components/demos/testimonials-fintech-demo";
import { ContactFintechDemo } from "@/components/demos/contact-fintech-demo";
import { TeamCarouselFintechDemo } from "@/components/demos/team-carousel-fintech-demo";
import { Popular } from "@/registry/odiaui/blocks/popular-fintech/popular";
import { HowItWorks } from "@/registry/odiaui/blocks/how-it-works-fintech/how-it-works";
import { Developers } from "@/registry/odiaui/blocks/developers-fintech/developers";
import { Testimonials } from "@/registry/odiaui/blocks/testimonials-fintech/testimonials";
import { ContactForm } from "@/registry/odiaui/blocks/contact-fintech/contact-form";
import { TeamCarousel } from "@/registry/odiaui/blocks/team-carousel-fintech/team-carousel";

export type RegistryCategory = "component" | "block" | "template";

export type RegistryProp = {
  name: string;
  type: string;
  default: string;
  desc: string;
};

export type Item = {
  slug: string;
  title: string;
  category: RegistryCategory;
  /** Path relative to `registry/odiaui/` (either a `.tsx` file or a directory). */
  source: string;
  /** Additional source paths relative to `registry/odiaui/` shown with the item's code. */
  extraSources?: string[];
  /** Optional callout shown near the top of the docs page. */
  note?: ReactNode;
  tags: string[];
  text: string;
  deps: string;
  target: string;
  /** Optional override for the CSS `@import` path shown in manual install steps. */
  cssImport?: string;
  usage: string;
  preview: ReactNode;
  /** Optional full-viewport preview used by `/preview/[slug]` (defaults to `preview`). */
  fullPreview?: ReactNode;
  props?: RegistryProp[];
};

export const items: Item[] = [
  {
    slug: "button",
    title: "Button",
    category: "component",
    source: "components/button.tsx",
    tags: ["Component", "shadcn"],
    text: "Pill-shaped buttons with four variants and four sizes, ready for light and dark.",
    deps: "class-variance-authority clsx tailwind-merge",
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
    ],
  },
  {
    slug: "toast",
    title: "Toast",
    category: "component",
    source: "components/toast.tsx",
    tags: ["Component", "Feedback", "Motion"],
    text: "Stacked notification toasts with imperative toast() helper, auto-dismiss, and semantic variants.",
    deps: "motion lucide-react clsx tailwind-merge",
    target: "components/ui/toast.tsx",
    usage: `import { Toaster, toast } from "@/components/ui/toast"\n\ntoast({ title: "Saved", variant: "success" })\n\n<Toaster />`,
    preview: <ToastDemo />,
    props: [
      { name: "variant", type: '"default" | "success" | "warning" | "destructive"', default: '"default"', desc: "Default toast tone." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the toast viewport container." },
    ],
  },
  {
    slug: "signature",
    title: "Signature",
    category: "component",
    source: "components/signature.tsx",
    tags: ["Component", "Text", "SVG", "Animation"],
    text: "An animated handwritten signature that draws itself with a pen, using a hand-traced odiaui mark or any font for custom text.",
    deps: "motion opentype.js clsx tailwind-merge",
    target: "components/ui/signature.tsx",
    extraSources: ["components/odiaui-signature.ts"],
    note: (
      <div className="space-y-2">
        <p>
          Pass{" "}
          <code className="rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[11.5px] text-fg">{"art={odiauiSignature}"}</code>{" "}
          (imported from{" "}
          <code className="rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[11.5px] text-fg">lib/odiaui-signature.ts</code>)
          to draw the hand-traced odiaui mark, or pass{" "}
          <code className="rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[11.5px] text-fg">text</code>{" "}
          and{" "}
          <code className="rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[11.5px] text-fg">fontUrl</code>{" "}
          pointing to a TTF, OTF or WOFF (not WOFF2) file you place in{" "}
          <code className="rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[11.5px] text-fg">public/fonts/</code>.
          The demo uses Raustila, included on this site at{" "}
          <code className="rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[11.5px] text-fg">/fonts/raustila-Regular.ttf</code>.
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            href="https://odiaui.xyz/fonts/raustila-Regular.ttf"
            download="raustila-Regular.ttf"
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 font-mono text-[11px] font-medium text-fg transition-colors hover:border-fg/30 hover:bg-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30"
          >
            Download Raustila
          </a>
        </div>
      </div>
    ),
    usage: `import { Signature } from "@/components/ui/signature"
import { odiauiSignature } from "@/lib/odiaui-signature"

export default function Page() {
  return (
    <>
      <Signature art={odiauiSignature} className="max-w-md text-fg" />
      <Signature
        text="Your Name"
        fontUrl="/fonts/raustila-Regular.ttf"
        duration={3}
        className="max-w-md text-blue-600"
      />
    </>
  )
}`,
    preview: (
      <div className="flex h-[420px] w-full items-center justify-center overflow-hidden">
        <div className="w-full max-w-2xl scale-[0.6]">
          <SignatureDemo />
        </div>
      </div>
    ),
    props: [
      { name: "text", type: "string", default: "—", desc: "Your own text. Must be paired with fontUrl, or pass art instead." },
      { name: "fontUrl", type: "string", default: "—", desc: "URL to a TTF, OTF or WOFF (not WOFF2) font used to draw custom text. Required with text." },
      { name: "art", type: "SignatureArt", default: "—", desc: "Hand-traced signature (viewBox, outline and pen strokes). Pass odiauiSignature from lib/odiaui-signature.ts, or use text + fontUrl." },
      { name: "duration", type: "number", default: "2.4", desc: "Writing time in seconds." },
      { name: "delay", type: "number", default: "0.2", desc: "Delay in seconds before the pen starts." },
      { name: "penWidth", type: "number", default: "80", desc: "Width of the reveal pen in font mode, on a 1000-unit em." },
      { name: "progress", type: "MotionValue<number>", default: "—", desc: "Optional 0–1 motion value to sync other elements with the pen. SignaturePreloader supplies its own." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root SVG or fallback text." },
      { name: "onComplete", type: "() => void", default: "—", desc: "Called when the drawing finishes, or if loading the custom font fails." },
    ],
  },
  {
    slug: "signature-preloader",
    title: "Signature Preloader",
    category: "component",
    source: "components/signature-preloader.tsx",
    tags: ["Component", "Loader", "Signature", "Motion"],
    text: "Full-screen loading curtain that writes the signature with a pen, waits for your data and page load, then lifts away with a curved reveal.",
    deps: "motion clsx tailwind-merge",
    target: "components/ui/signature-preloader.tsx",
    usage: `import { useEffect, useState } from "react"
import { SignaturePreloader } from "@/components/ui/signature-preloader"
import { odiauiSignature } from "@/lib/odiaui-signature"

export default function Layout() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/data").finally(() => setLoading(false))
  }, [])

  return (
    <SignaturePreloader
      art={odiauiSignature}
      loading={loading}
      showProgress
    />
  )
}`,
    preview: <SignaturePreloaderDemo />,
    props: [
      { name: "loading", type: "boolean", default: "false", desc: "Keeps the loader open while true, for your own data fetching." },
      { name: "waitForLoad", type: "boolean", default: "true", desc: "Also wait for the window load event before revealing the page." },
      { name: "hold", type: "number", default: "0.35", desc: "Seconds to rest on the finished signature." },
      { name: "skippable", type: "boolean", default: "true", desc: "Click or press Escape, Enter or Space to lift the curtain early." },
      { name: "showProgress", type: "boolean", default: "false", desc: "Show a thin progress bar driven by the signature pen." },
      { name: "exit", type: '"curtain" | "fade"', default: '"curtain"', desc: '"curtain" slides the panel up with a curved trailing edge; "fade" dissolves it.' },
      { name: "className", type: "string", default: "—", desc: "Colors and background for the overlay, e.g. \"bg-white text-[#0c0e12]\"." },
      { name: "signatureClassName", type: "string", default: "—", desc: "Extra classes for the wrapper around the signature." },
      { name: "onComplete", type: "() => void", default: "—", desc: "Called after the exit animation finishes." },
      { name: "…SignatureSource & SignatureOptions", type: "SignatureSource & SignatureOptions", default: "—", desc: "Pick text + fontUrl or art, plus duration, delay and penWidth; forwarded to Signature." },
    ],
  },
  {
    slug: "segment-dock",
    title: "Segment Dock",
    category: "component",
    source: "components/segment-dock.tsx",
    tags: ["Component", "Navigation"],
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
    slug: "hold-to-delete",
    title: "Hold to Delete",
    category: "component",
    source: "components/hold-to-delete.tsx",
    tags: ["Component", "Button"],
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
    slug: "confetti-button",
    title: "Confetti Button",
    category: "component",
    source: "components/confetti-button.tsx",
    tags: ["Component", "Button"],
    text: "A button with four confetti effects: fullscreen, burst, cannons and rain. Confetti is drawn on a temporary canvas and respects reduced-motion preferences.",
    deps: "class-variance-authority clsx tailwind-merge",
    target: "components/ui/confetti-button.tsx",
    usage: `import { ConfettiButton } from "@/components/ui/confetti-button"

<ConfettiButton>Celebrate</ConfettiButton>

<ConfettiButton effect="burst" variant="secondary">Like</ConfettiButton>
<ConfettiButton effect="cannons" size="lg">Order placed</ConfettiButton>
<ConfettiButton effect="rain" variant="secondary">Welcome</ConfettiButton>

<ConfettiButton confetti={{ count: 320, colors: ["#f59e0b", "#fbbf24", "#fb923c"] }}>
  Odia gold
</ConfettiButton>`,
    preview: <ConfettiButtonDemo />,
    props: [
      { name: "effect", type: '"fullscreen" | "burst" | "cannons" | "rain"', default: '"fullscreen"', desc: "Which confetti pattern to fire on click." },
      { name: "confetti", type: "{ count?: number; spread?: number; gravity?: number; colors?: string[] }", default: "—", desc: "Override particle count, spread, gravity, or colors." },
      { name: "variant", type: '"default" | "secondary" | "ghost" | "destructive"', default: '"default"', desc: "Button variant (inherited from Button)." },
      { name: "size", type: '"sm" | "default" | "lg" | "icon"', default: '"default"', desc: "Button size (inherited from Button)." },
      { name: "onClick", type: "React.MouseEventHandler<HTMLButtonElement>", default: "—", desc: "Your click handler; confetti fires after it runs." },
    ],
  },
  {
    slug: "invoice-printer",
    title: "Invoice Printer",
    category: "component",
    source: "components/invoice-printer.tsx",
    tags: ["Component", "Invoice", "Printer"],
    text: "An interactive thermal printer that prints a receipt-style invoice with a QR code, editable line items, and tear-off animations.",
    deps: "motion qrcode-generator",
    target: "components/ui/invoice-printer.tsx",
    usage: `import { useRef } from "react"
import InvoicePrinter, { type InvoicePrinterHandle } from "@/components/ui/invoice-printer"

const ref = useRef<InvoicePrinterHandle>(null)

<InvoicePrinter ref={ref} />

<button onClick={() => ref.current?.print()}>Print invoice</button>
<button onClick={() => ref.current?.tear()}>Tear off</button>`,
    preview: <InvoicePrinterDemo />,
    props: [
      { name: "ref", type: "Ref<InvoicePrinterHandle>", default: "—", desc: "Optional handle exposing print() to print an invoice and tear() to tear the paper off." },
      { name: "merchantName", type: "string", default: '"STUDIO LUMEN"', desc: "Store or studio header printed at the top of the receipt." },
      { name: "merchantAddress", type: "string", default: '"12 Sample Street, Your City"', desc: "Address line printed below the header." },
      { name: "merchantMeta", type: "string", default: '"TAX ID 21ABCDE1234F1Z5 · 555-019-2834"', desc: "Tax ID and contact metadata line." },
      { name: "customerName", type: "string", default: '"Alex Morgan"', desc: "Default editable customer name on the receipt." },
      { name: "customerPhone", type: "string", default: '"+1 (555) 014-8920"', desc: "Default editable customer phone on the receipt." },
      { name: "currency", type: "string", default: '"USD"', desc: "Currency code shown next to the total and encoded in the QR link." },
      { name: "upiId", type: "string", default: '"studio@upi"', desc: "Payment handle encoded into the QR code." },
      { name: "items", type: "InvoiceItem[]", default: "3 sample items", desc: "Line items with name, quantity, and rate." },
    ],
  },
  {
    slug: "lanyard-id-card",
    title: "Lanyard ID Card",
    category: "component",
    source: "components/lanyard-id-card.tsx",
    tags: ["Component", "3D", "Card"],
    text: "A draggable 3D ID card hanging from a physics-simulated lanyard, with a buckle, metal clasp, and spinning badge that reacts to momentum.",
    deps: "motion three",
    target: "components/ui/lanyard-id-card.tsx",
    usage: `import { LanyardIdCard } from "@/components/ui/lanyard-id-card"

<LanyardIdCard
  name="Marcus Harrington"
  role="Protocol & Growth Architect"
  company="Acme Labs"
  logo="/logo.svg"
  photo="/avatar.png"
  strapColor="#1f63ee"
  cardColor="#f47322"
/>`,
    preview: <LanyardIdCardDemo />,
    props: [
      { name: "name", type: "string", default: '"Marcus Harrington"', desc: "Name printed on the card." },
      { name: "role", type: "string", default: '"Protocol & Growth Architect"', desc: "Role printed below the name." },
      { name: "company", type: "string", default: '"Your Company"', desc: "Company printed on the card, back, and strap." },
      { name: "logo", type: "string", default: '""', desc: "Optional logo URL; falls back to a built-in emblem." },
      { name: "photo", type: "string", default: "—", desc: "Optional portrait URL shown on the card." },
      { name: "strapColor", type: "string", default: '"#1f63ee"', desc: "Color of the lanyard strap and buckle." },
      { name: "cardColor", type: "string", default: '"#f47322"', desc: "Accent color on the card face and back." },
      { name: "backdrop", type: '"linen" | "studio"', default: "—", desc: "Optional built-in backdrop. Omit for a transparent background so the lanyard sits on your own background." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the root element." },
    ],
  },
  {
    slug: "eraser-wrap",
    title: "Eraser Wrap",
    category: "component",
    source: "components/eraser-wrap.tsx",
    tags: ["Component", "Eraser", "Motion"],
    text: "Wrap any content and rub its text away with a springy 3D eraser, rubber crumbs, and a paper-rubbing sound.",
    deps: "motion",
    target: "components/ui/eraser-wrap.tsx",
    usage: `import { useRef } from "react"
import { EraserWrap, type EraserWrapHandle } from "@/components/ui/eraser-wrap"

export default function Demo() {
  const eraser = useRef<EraserWrapHandle>(null)
  return (
    <>
      <EraserWrap
        ref={eraser}
        className="p-8"
        onErase={(progress) => console.log(progress)}
      >
        <h1 className="text-5xl font-bold">Make a mistake.</h1>
        <p className="mt-3">Then rub it out.</p>
      </EraserWrap>
      <button onClick={() => eraser.current?.reset()}>Rewrite</button>
      <button onClick={() => eraser.current?.blowCrumbs()}>Blow crumbs</button>
    </>
  )
}`,
    preview: <EraserWrapDemo />,
    props: [
      { name: "children", type: "ReactNode", default: "—", desc: "Content whose text can be erased." },
      { name: "ref", type: "Ref<EraserWrapHandle>", default: "—", desc: "Handle exposing reset() to repaint the text and blowCrumbs() to scatter the crumbs." },
      { name: "strength", type: "number", default: "0.4", desc: "Lift per pass, from 0.05 to 1." },
      { name: "size", type: "number", default: "76", desc: "Eraser width in px." },
      { name: "sound", type: "boolean", default: "true", desc: "Play the paper-rubbing sound while erasing." },
      { name: "crumbs", type: "boolean", default: "true", desc: "Drop rubber crumbs as you erase." },
      { name: "disabled", type: "boolean", default: "false", desc: "Turns erasing off and hides the eraser." },
      { name: "label", type: "string", default: '"Eraser"', desc: "Text printed on the eraser sleeve." },
      { name: "onErase", type: "(progress: number) => void", default: "—", desc: "Called after each stroke with the erased share, from 0 to 1." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the root wrapper." },
    ],
  },
  {
    slug: "rounded-carousel",
    title: "Rounded Carousel",
    category: "component",
    source: "components/rounded-carousel.tsx",
    tags: ["Component", "Carousel"],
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
    slug: "curved-carousel",
    title: "Curved Carousel",
    category: "component",
    source: "components/curved-carousel.tsx",
    tags: ["Component", "Carousel", "WebGL"],
    text: "A swipeable WebGL strip of media cards that flares, streaks and splits colour at its edges.",
    deps: "clsx tailwind-merge",
    target: "components/ui/curved-carousel.tsx",
    usage: `import { CurvedCarousel } from "@/components/ui/curved-carousel"

export default function Page() {
  return (
    <CurvedCarousel
      slides={[
        { src: "/shots/one.png", alt: "Project one", href: "/work/one" },
        { src: "/shots/two.png", alt: "Project two" },
      ]}
    />
  )
}`,
    preview: <CurvedCarouselDemo />,
    fullPreview: <CurvedCarousel />,
    props: [
      { name: "slides", type: "CurvedSlide[]", default: "SAMPLE_SLIDES", desc: "Cards on the strip with src, alt and optional href. Remote images must allow CORS." },
      { name: "aspect", type: "number", default: "1.6", desc: "Card width divided by height." },
      { name: "mobileAspect", type: "number", default: "0.8", desc: "Card width divided by height below 640px." },
      { name: "autoPlay", type: "boolean", default: "true", desc: "Advance automatically after each card rests." },
      { name: "interval", type: "number", default: "900", desc: "Rest time per card in ms." },
      { name: "duration", type: "number", default: "650", desc: "Length of one slide transition in ms." },
      { name: "pauseOnHover", type: "boolean", default: "false", desc: "Pause auto-play while hovered." },
      { name: "flare", type: "number", default: "1", desc: "Edge flare strength. 0 turns it off." },
      { name: "smear", type: "number", default: "1", desc: "Edge streak strength. 0 turns it off." },
      { name: "chroma", type: "number", default: "1", desc: "Colour-split strength. 0 turns it off." },
      { name: "nextLabel", type: "ReactNode | null", default: '"Swipe ›"', desc: "Label of the built-in next button. Pass null to hide it." },
      { name: "onSlideChange", type: "(index: number) => void", default: "—", desc: "Called whenever the active card changes." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the root." },
    ],
  },
  {
    slug: "infinite-gallery",
    title: "Infinite Gallery",
    category: "component",
    source: "components/infinite-gallery/InfiniteGallery.tsx",
    extraSources: [
      "components/infinite-gallery/gallery-engine.ts",
      "components/infinite-gallery/infinite-gallery.css",
    ],
    tags: ["Component", "Gallery", "WebGL", "Media"],
    text: "An infinite WebGL image and video gallery with seven 3D layout variants, masonry mode, built-in controls, and an opened viewer. No dependencies beyond React.",
    deps: "react",
    target: "components/infinite-gallery/",
    usage: `import { useRef } from "react"
import { InfiniteGallery, type GalleryHandle, type GalleryItem } from "@/components/infinite-gallery/InfiniteGallery"

const items: GalleryItem[] = [
  { src: "/one.jpg", alt: "One", ratio: 1.25 },
  { src: "/clip.mp4", type: "video", alt: "Clip", ratio: 1.4, href: "/work/clip" },
]

export default function Page() {
  const gallery = useRef<GalleryHandle>(null)
  return (
    <div className="h-svh">
      <InfiniteGallery ref={gallery} items={items} />
    </div>
  )
}`,
    preview: <InfiniteGalleryDemo />,
    fullPreview: <InfiniteGalleryFullPreview />,
    props: [
      { name: "items", type: "GalleryItem[]", default: "—", desc: "Media cards with src, alt, ratio (height / width), type (image or video), caption and href." },
      { name: "variant", type: "Variant | Partial<Preset>", default: '"depth"', desc: "Controlled layout: tilt, deck, depth, plain, skew, turn, sweep, or custom { rx, ry, rz, skew, zoom, x, persp, side }. Pair with onVariantChange." },
      { name: "defaultVariant", type: "Variant | Partial<Preset>", default: '"depth"', desc: "Initial layout when variant is uncontrolled." },
      { name: "onVariantChange", type: "(variant: Variant) => void", default: "—", desc: "Called when a built-in variant pill is selected." },
      { name: "mode", type: '"infinite" | "masonry"', default: '"infinite"', desc: "Controlled display mode. Pair with onModeChange." },
      { name: "defaultMode", type: '"infinite" | "masonry"', default: '"infinite"', desc: "Initial mode when mode is uncontrolled." },
      { name: "onModeChange", type: "(mode: GalleryMode) => void", default: "—", desc: "Called when the built-in mode switch changes." },
      { name: "scrollMode", type: '"capture" | "page"', default: '"capture"', desc: '"capture" lets the wheel and drag move the gallery; "page" follows window scroll."' },
      { name: "columns", type: "number", default: "4", desc: "Column count on wide screens. Narrows to 2 or 3 columns on small screens." },
      { name: "gap", type: "number", default: "16", desc: "Space between cards in px." },
      { name: "radius", type: "number", default: "10", desc: "Card corner radius in px." },
      { name: "speed", type: "number", default: "15", desc: "Auto-scroll speed in px per second. 0 turns it off." },
      { name: "smear", type: "number", default: "1", desc: "Strength of the rainbow edge smear, from 0 to 1." },
      { name: "background", type: "string", default: '"#ffffff"', desc: "Any CSS colour behind the cards." },
      { name: "maxTextureSize", type: "number", default: "1024", desc: "Longest side of a texture in px. Larger images are scaled down." },
      { name: "showControls", type: "boolean", default: "true", desc: "Show the built-in mode switch and variant pills." },
      { name: "renderControls", type: "(state: ControlsState) => ReactNode", default: "—", desc: "Replace the built-in controls with your own UI." },
      { name: "renderViewer", type: "(state: ViewerState) => ReactNode", default: "—", desc: "Replace the opened view bar with your own UI." },
      { name: "onOpen", type: "(item: GalleryItem, index: number) => void", default: "—", desc: "Called when a card opens." },
      { name: "onClose", type: "() => void", default: "—", desc: "Called when the opened view closes." },
      { name: "onError", type: "(item: GalleryItem, index: number) => void", default: "—", desc: "Called when an image or video fails to load." },
      { name: "ref", type: "Ref<GalleryHandle>", default: "—", desc: "Handle exposing scrollTo(i), open(i), close(), pause() and play()." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the root. The gallery fills its parent, so give the parent a height." },
    ],
  },
  {
    slug: "odaiui-gallery",
    title: "Odaiui Gallery",
    category: "component",
    source: "components/odaiui-gallery.tsx",
    tags: ["Component", "Gallery", "3D", "Scroll", "Media"],
    text: "Scroll-driven 3D image gallery that morphs through halo, orbit and tunnel formations with drag-to-spin motion, keyboard controls and a lightbox viewer.",
    deps: "motion",
    target: "components/ui/odaiui-gallery.tsx",
    usage: `import { OdaiuiGallery, type OdaiuiGalleryImage } from "@/components/ui/odaiui-gallery"

const images: OdaiuiGalleryImage[] = [
  { src: "/photos/one.jpg", alt: "Neon studio", caption: "Neon studio" },
  { src: "/photos/two.jpg", alt: "Gold hoops", caption: "Gold hoops" },
  { src: "/photos/three.jpg", alt: "Bold fashion", caption: "Bold fashion" },
]

export default function Page() {
  return (
    <OdaiuiGallery
      images={images}
      headlines={[
        { top: "Every idea", accent: "deserves" },
        { top: "a little", accent: "depth" },
        { top: "and its own", accent: "orbit" },
      ]}
    />
  )
}`,
    preview: <OdaiuiGalleryDemo />,
    fullPreview: <OdaiuiGalleryFullPreview />,
    props: [
      { name: "images", type: "OdaiuiGalleryImage[]", default: "—", desc: "Gallery photos with src, alt and optional caption. Images repeat to fill the formations." },
      { name: "headlines", type: "OdaiuiGalleryHeadline[]", default: "DEFAULT_HEADLINES", desc: "One headline per formation, split into a sans top line and an italic serif accent." },
      { name: "formations", type: "OdaiuiGalleryFormation[]", default: '["halo", "orbit", "tunnel"]', desc: "Formations to scroll through, in order. Each is halo, orbit or tunnel." },
      { name: "count", type: "number", default: "24", desc: "Number of floating cards, clamped between 1 and 24." },
      { name: "speed", type: "number", default: "1", desc: "Idle rotation speed. 0 stops the drift." },
      { name: "depth", type: "number", default: "1", desc: "3D depth and blur strength, from 0 to 1.5." },
      { name: "scrollLength", type: "string", default: '"420vh"', desc: "Total scroll length of the gallery section." },
      { name: "scrollContainer", type: "RefObject<HTMLElement | null>", default: "—", desc: "Pass the scrolling element when the gallery is not driven by the page." },
      { name: "showControls", type: "boolean", default: "true", desc: "Show the formation pills and pause button." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the section, including its background and text colour." },
      { name: "titleClassName", type: "string", default: '""', desc: "Extra classes for the centered headline overlay." },
    ],
  },
  {
    slug: "before-after-slider",
    title: "Before After Slider",
    category: "component",
    source: "components/before-after-slider.tsx",
    tags: ["Component", "Slider", "Comparison", "Image", "Canvas"],
    text: "A draggable before-and-after comparison slider rendered on canvas with a liquid, velocity-reactive divider.",
    deps: "motion clsx tailwind-merge",
    target: "components/ui/before-after-slider.tsx",
    usage: `import { BeforeAfterSlider } from "@/components/ui/before-after-slider"

export default function Page() {
  return (
    <BeforeAfterSlider
      before="/before.jpg"
      after="/after.jpg"
      beforeLabel="Before"
      afterLabel="After"
      className="aspect-[4/3] max-w-xl rounded-2xl"
    />
  )
}`,
    preview: <BeforeAfterSliderDemo />,
    props: [
      { name: "before", type: "string", default: "—", desc: "Image URL shown on the left side of the divider." },
      { name: "after", type: "string", default: "—", desc: "Image URL shown on the right side of the divider." },
      { name: "beforeLabel", type: "string", default: '"Before"', desc: "Badge text at the bottom left." },
      { name: "afterLabel", type: "string", default: '"After"', desc: "Badge text at the bottom right." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the root. Defaults to aspect-4/5 with max-w-md." },
    ],
  },
  {
    slug: "gravity-play",
    title: "Gravity Play",
    category: "component",
    source: "components/gravity-play/GravityPlay.tsx",
    extraSources: ["components/gravity-play/flowers.ts"],
    tags: ["Component", "Physics", "Interactive", "Playground"],
    text: "A playful physics stage of painted flowers and custom items you can toss around, with gravity presets and a monochrome mode.",
    deps: "matter-js motion",
    target: "components/gravity-play/",
    usage: `import { GravityPlay, type GravityItem } from "@/components/gravity-play/GravityPlay"

const items: GravityItem[] = [
  { id: "sunflower", flower: "sunflower" },
  { id: "rose", flower: "rose", scale: 1.2 },
  { id: "logo", src: "/logo.png", label: "Open site", href: "https://example.com" },
]

export default function Page() {
  return (
    <div className="h-svh">
      <GravityPlay variant="bouncy" tone="color" items={items} />
    </div>
  )
}`,
    preview: <GravityPlayDemo />,
    fullPreview: <GravityPlayFullPreview />,
    props: [
      { name: "variant", type: '"gravity" | "flip" | "zero" | "bouncy"', default: '"gravity"', desc: "Physics preset: falling, reversed gravity, zero-gravity drift, or bouncy." },
      { name: "tone", type: '"color" | "mono"', default: '"color"', desc: "Render the built-in flowers in colour or grayscale." },
      { name: "items", type: "GravityItem[]", default: "DEFAULT_ITEMS", desc: "Items to simulate. Use flower for a built-in bloom or src for a custom image/icon, with optional label, href and scale. Keep the array reference stable." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the stage. The stage fills its parent and has a 24rem minimum height." },
    ],
  },
  {
    slug: "hover-select",
    title: "Hover Select",
    category: "component",
    source: "components/hover-select.tsx",
    tags: ["Component", "Interactive", "Selection", "Animation"],
    text: "Selectable wrapper that sweeps animated edges, corner handles, a size readout and a pointer around any content on hover, focus or click.",
    deps: "motion clsx tailwind-merge",
    target: "components/ui/hover-select.tsx",
    usage: `import { HoverSelect } from "@/components/ui/hover-select"

export default function Page() {
  return (
    <HoverSelect showSize showCursor onSelectedChange={(selected) => console.log(selected)}>
      <span className="text-5xl font-bold">Your logo</span>
    </HoverSelect>
  )
}`,
    preview: <HoverSelectDemo />,
    fullPreview: <HoverSelectFullPreview />,
    props: [
      { name: "children", type: "ReactNode", default: "—", desc: "Content wrapped by the selectable frame." },
      { name: "trigger", type: '"hover" | "click" | "manual"', default: '"hover"', desc: '"hover" previews on hover/focus and selects on click, "click" only selects on click, "manual" disables interaction and leaves selection to your code.' },
      { name: "selected", type: "boolean", default: "—", desc: "Controlled selection state. Leave undefined to let the component manage it." },
      { name: "defaultSelected", type: "boolean", default: "false", desc: "Initial selection when uncontrolled." },
      { name: "onSelectedChange", type: "(selected: boolean) => void", default: "—", desc: "Called when the selection is toggled by click or keyboard." },
      { name: "showHandles", type: "boolean", default: "true", desc: "Show the four petal-shaped corner handles." },
      { name: "showSize", type: "boolean", default: "false", desc: "Show a live width × height badge below the item." },
      { name: "showCursor", type: "boolean", default: "false", desc: "Slide in a decorative pointer at the bottom-right corner." },
      { name: "className", type: "string", default: '""', desc: 'Extra classes on the root. Set colors with [--hs-color:…] and [--hs-bg:…] CSS variables (defaults: blue-600 and --background).' },
    ],
  },
  {
    slug: "word-reveal",
    title: "Word Reveal",
    category: "component",
    source: "components/word-reveal.tsx",
    tags: ["Component", "Text", "Media", "Interactive"],
    text: "Highlight linked words in a sentence and reveal matching images on hover, focus or tap with follow, inline and backdrop styles.",
    deps: "motion",
    target: "components/ui/word-reveal.tsx",
    usage: `import { WordReveal, type RevealMedia } from "@/components/ui/word-reveal"

const media: Record<string, RevealMedia> = {
  coffee: { src: "/coffee.jpg", alt: "A cup of coffee" },
  cat: { src: "/cat.jpg", alt: "A cat" },
}

export default function Page() {
  return (
    <WordReveal
      text="Mornings start with {coffee} and a {cat}."
      media={media}
      variant="follow"
    />
  )
}`,
    preview: <WordRevealDemo />,
    fullPreview: <WordRevealFullPreview />,
    props: [
      { name: "text", type: "string", default: "—", desc: 'Sentence with linked words wrapped in braces, e.g. "Start with {coffee}."' },
      { name: "media", type: "Record<string, RevealMedia>", default: "—", desc: "Map of word keys to images ({ src, alt }) that open when the matching word is active." },
      { name: "variant", type: '"follow" | "inline" | "backdrop"', default: '"follow"', desc: '"follow" floats a card near the pointer, "inline" expands the image inside the word, and "backdrop" cross-fades it behind the paragraph.' },
      { name: "renderImage", type: "(media: RevealMedia) => ReactNode", default: "<img />", desc: "Swap in next/image or any custom image renderer." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the root wrapper." },
    ],
  },
  {
    slug: "text-reveal-scroll",
    title: "Text Reveal Scroll",
    category: "component",
    source: "components/text-reveal-scroll.tsx",
    tags: ["Component", "Text", "Scroll", "Animation"],
    text: "Scroll-driven text reveal that animates words with fade, rise, drop, rotate or underline effects while keeping your own markup and classes.",
    deps: "motion",
    target: "components/ui/text-reveal-scroll.tsx",
    usage: `import { TextRevealScroll } from "@/components/ui/text-reveal-scroll"

export default function Page() {
  return (
    <TextRevealScroll effect="rise" pin>
      <p>Your words come alive as you scroll.</p>
    </TextRevealScroll>
  )
}`,
    preview: <TextRevealDemo />,
    fullPreview: <TextRevealFullPreview />,
    props: [
      { name: "children", type: "ReactNode", default: "—", desc: "The text or markup to reveal. Your own elements and classes are kept while text nodes split into words." },
      { name: "effect", type: '"fade" | "rise" | "drop" | "rotate" | "underline"', default: '"fade"', desc: "Reveal motion for each word: fade, slide up, drop in, rotate in, or draw an underline." },
      { name: "muted", type: "number", default: "0.2", desc: "Opacity of unread words, clamped between 0.1 and 0.6." },
      { name: "wave", type: "number", default: "4", desc: "Words in transition at once, clamped between 2 and 8." },
      { name: "smoothness", type: "number", default: "120", desc: "Easing time in ms, clamped between 40 and 240." },
      { name: "pin", type: "boolean", default: "true", desc: "Hold the text on screen with a sticky 200vh scroll stage while it reveals. Set false to reveal in place." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the text wrapper." },
    ],
  },
  {
    slug: "bottom-nav",
    title: "Bottom Nav",
    category: "component",
    source: "components/bottom-nav.tsx",
    tags: ["Component", "Navigation", "Mobile", "Scroll"],
    text: "Floating bottom navigation with a liquid wave indicator that expands the active tab, follows page scroll and supports keyboard navigation.",
    deps: "motion",
    target: "components/ui/bottom-nav.tsx",
    usage: `import { BottomNav, type BottomNavItem } from "@/components/ui/bottom-nav"
import { FiBriefcase, FiHome, FiMail, FiUser } from "react-icons/fi"

const items: BottomNavItem[] = [
  { id: "home", label: "Home", icon: FiHome, href: "#home" },
  { id: "about", label: "About", icon: FiUser, href: "#about" },
  { id: "work", label: "Work", icon: FiBriefcase, href: "#work" },
  { id: "contact", label: "Contact", icon: FiMail, href: "#contact" },
]

export default function Page() {
  return (
    <>
      <section id="home" className="min-h-svh">...</section>
      <section id="about" className="min-h-svh">...</section>
      <section id="work" className="min-h-svh">...</section>
      <section id="contact" className="min-h-svh">...</section>
      <BottomNav items={items} />
    </>
  )
}`,
    preview: <BottomNavDemo />,
    fullPreview: <BottomNavFullPreview />,
    props: [
      { name: "items", type: "BottomNavItem[]", default: "—", desc: "Navigation items with an id, label, icon component and optional href. An href like #work also tracks the page scroll." },
      { name: "value", type: "string", default: "—", desc: "Controlled active item id. Leave unset to let the nav manage its own active state." },
      { name: "onChange", type: "(id: string) => void", default: "—", desc: "Called when a tab is selected." },
      { name: "speed", type: "number", default: "1", desc: "Animation speed for the liquid indicator and label transition. 1 is normal, 1.5 is faster." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the nav pill." },
    ],
  },
  {
    slug: "dynamic-navbar",
    title: "Dynamic Navbar",
    category: "component",
    source: "components/dynamic-navbar.tsx",
    tags: ["Component", "Navigation", "Navbar", "Scroll"],
    text: "A floating pill navigation bar that tracks the active section on scroll, collapses to the current link, and expands on hover, focus or tap.",
    deps: "motion clsx tailwind-merge",
    target: "components/ui/dynamic-navbar.tsx",
    usage: `import { DynamicNavbar, type NavItem } from "@/components/ui/dynamic-navbar"

const items: NavItem[] = [
  { label: "Hero", href: "#hero" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
]

export default function Page() {
  return (
    <main>
      <DynamicNavbar
        items={items}
        action={{ label: "Get app", href: "#pricing" }}
        glassAtTop
      />
      <section id="hero" className="h-svh">...</section>
      <section id="features" className="h-svh">...</section>
      <section id="pricing" className="h-svh">...</section>
    </main>
  )
}`,
    preview: <DynamicNavbarDemo />,
    fullPreview: <DynamicNavbarFullPreview />,
    props: [
      { name: "items", type: "NavItem[]", default: "—", desc: "Navigation links. Each href must point to a section id on the page (e.g. #features)." },
      { name: "action", type: "{ label: string; href: string }", default: "—", desc: "Primary action pill shown at the right end of the bar." },
      { name: "logo", type: "ReactNode", default: "<Chakra />", desc: "Logo rendered inside the home link at the left end." },
      { name: "glassAtTop", type: "boolean", default: "false", desc: "Use lighter glass at the top of the page for dark or saturated heroes. Switches to dark glass after scrolling." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the nav pill." },
    ],
  },
  {
    slug: "logo-intro",
    title: "Logo Intro",
    category: "component",
    source: "components/logo-intro.tsx",
    tags: ["Component", "Intro", "Logo", "Animation"],
    text: "Logo reveal that unmasks the mark, slides out the wordmark and opens the frame into your page.",
    deps: "motion clsx tailwind-merge",
    target: "components/ui/logo-intro.tsx",
    usage: `import { LogoIntro } from "@/components/ui/logo-intro"

export default function Page() {
  return (
    <LogoIntro wordmark="OdiaUI" background={<div className="size-full bg-neutral-900" />}>
      {() => (
        <main className="flex min-h-svh items-center justify-center">
          <h1 className="text-5xl font-semibold">Your page</h1>
        </main>
      )}
    </LogoIntro>
  )
}`,
    preview: <LogoIntroDemo />,
    fullPreview: <LogoIntroFullPreview />,
    props: [
      { name: "mark", type: "ReactNode", default: "MARK", desc: "Logo mark shown first. Any SVG or <img> works and keeps its own proportions." },
      { name: "wordmark", type: "string", default: '"logoipsum"', desc: 'Name that slides out beside the mark. Pass "" if the logo already contains the name.' },
      { name: "background", type: "ReactNode", default: "—", desc: "Element that fills the frame and settles from a slight zoom as it opens." },
      { name: "children", type: "(open: boolean) => ReactNode", default: "—", desc: "Page content. `open` turns true when the frame starts to expand." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the section root." },
    ],
  },
  {
    slug: "velocity-tilt-progress",
    title: "Velocity Tilt Progress",
    category: "component",
    source: "components/velocity-tilt-progress.tsx",
    tags: ["Component", "Progress"],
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
    slug: "spinner",
    title: "Spinner",
    category: "component",
    source: "components/spinner.tsx",
    tags: ["Component", "Loader", "Feedback"],
    text: "Eight SVG loading spinners with built-in animation, no CSS required, and colour inherited from currentColor.",
    deps: "clsx tailwind-merge",
    target: "components/ui/spinner.tsx",
    usage: `import { Spinner } from "@/components/ui/spinner"

<Spinner variant="pinwheel" size={24} />`,
    preview: <SpinnerDemo />,
    props: [
      { name: "variant", type: '"default" | "circle" | "pinwheel" | "circle-filled" | "ellipsis" | "ring" | "bars" | "infinite"', default: '"default"', desc: "Spinner shape." },
      { name: "size", type: "number", default: "24", desc: "Width and height in px." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the SVG element." },
    ],
  },
  {
    slug: "depth-reveal",
    title: "Depth Reveal",
    category: "component",
    source: "components/text-animations/depth-reveal.tsx",
    extraSources: ["components/text-animations/chars.tsx"],
    tags: ["Component", "Text", "Motion"],
    text: "3D depth-reveal headline that flies in letter by letter, stacks layered shadows behind it, and tilts toward the pointer.",
    deps: "motion",
    target: "components/text-animations/",
    usage: `import { DepthReveal } from "@/components/text-animations/depth-reveal"

<DepthReveal text="Depth you can feel" className="text-5xl font-semibold" />`,
    preview: <DepthRevealDemo />,
    props: [
      { name: "text", type: "string", default: "—", desc: "Text to reveal. Words stay unbroken and screen readers get the plain string." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root." },
      { name: "duration", type: "number", default: "1.3", desc: "Per-letter reveal duration in seconds." },
      { name: "stagger", type: "number", default: "0.04", desc: "Delay between letters in seconds." },
      { name: "intensity", type: "number", default: "1", desc: "Depth strength for the Z travel and pointer tilt." },
      { name: "once", type: "boolean", default: "true", desc: "Animate only the first time it enters the viewport." },
    ],
  },
  {
    slug: "glyph-cascade",
    title: "Glyph Cascade",
    category: "component",
    source: "components/text-animations/glyph-cascade.tsx",
    extraSources: ["components/text-animations/chars.tsx"],
    tags: ["Component", "Text", "Motion"],
    text: "Letters spring up from below with a 3D rotate, blur and bounce cascade as the headline scrolls into view.",
    deps: "motion",
    target: "components/text-animations/",
    usage: `import { GlyphCascade } from "@/components/text-animations/glyph-cascade"

<GlyphCascade text="Cascade into view" className="text-5xl font-semibold" />`,
    preview: <GlyphCascadeDemo />,
    props: [
      { name: "text", type: "string", default: "—", desc: "Text to reveal. Words stay unbroken and screen readers get the plain string." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root." },
      { name: "stagger", type: "number", default: "0.035", desc: "Delay between letters in seconds." },
      { name: "delay", type: "number", default: "0", desc: "Delay before the first letter starts, in seconds." },
      { name: "duration", type: "number", default: "0.9", desc: "Spring duration for each letter." },
      { name: "once", type: "boolean", default: "true", desc: "Animate only the first time it enters the viewport." },
      { name: "onAnimationComplete", type: "() => void", default: "—", desc: "Called when the last letter finishes landing." },
    ],
  },
  {
    slug: "glyph-shuffle",
    title: "Glyph Shuffle",
    category: "component",
    source: "components/text-animations/glyph-shuffle.tsx",
    extraSources: ["components/text-animations/chars.tsx"],
    tags: ["Component", "Text", "Scramble"],
    text: "Decodes text with a rapid glyph scramble before each real character locks into place.",
    deps: "react",
    target: "components/text-animations/",
    usage: `import { GlyphShuffle } from "@/components/text-animations/glyph-shuffle"

<GlyphShuffle text="SIGNAL ACQUIRED" className="font-mono text-4xl font-semibold" />`,
    preview: <GlyphShuffleDemo />,
    props: [
      { name: "text", type: "string", default: "—", desc: "Text to decode. Words stay unbroken and screen readers get the plain string." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root." },
      { name: "duration", type: "number", default: "0.6", desc: "Time in seconds for a character to settle." },
      { name: "stagger", type: "number", default: "0.05", desc: "Delay between characters in seconds." },
      { name: "charset", type: "string", default: '"ABCDEFGHJKLMNPRSTUVXYZ0123456789#%&*+=<>/"', desc: "Pool of glyphs used for the scramble." },
      { name: "onAnimationComplete", type: "() => void", default: "—", desc: "Called when every character has settled." },
    ],
  },
  {
    slug: "kinetic-type",
    title: "Kinetic Type",
    category: "component",
    source: "components/text-animations/kinetic-type.tsx",
    extraSources: ["components/text-animations/chars.tsx"],
    tags: ["Component", "Text", "Marquee"],
    text: "Infinite three-row kinetic marquee whose speed and skew react to pointer drags.",
    deps: "motion",
    target: "components/text-animations/",
    usage: `import { KineticType } from "@/components/text-animations/kinetic-type"

<KineticType text="KINETIC TYPE" className="text-5xl font-semibold uppercase" />`,
    preview: <KineticTypeDemo />,
    props: [
      { name: "text", type: "string", default: "—", desc: "Phrase repeated across the three rows." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root." },
      { name: "speed", type: "number", default: "70", desc: "Base horizontal speed in px per second." },
      { name: "intensity", type: "number", default: "1", desc: "Skew strength while flung." },
      { name: "direction", type: '"left" | "right"', default: '"left"', desc: "Scroll direction of the rows." },
    ],
  },
  {
    slug: "line-cascade",
    title: "Line Cascade",
    category: "component",
    source: "components/text-animations/line-cascade.tsx",
    extraSources: ["components/text-animations/chars.tsx"],
    tags: ["Component", "Text", "Motion"],
    text: "Measures wrapped lines at any width and reveals each one with a masked rise and slight rotation.",
    deps: "motion",
    target: "components/text-animations/",
    usage: `import { LineCascade } from "@/components/text-animations/line-cascade"

<LineCascade text="Every line rises into place." className="text-4xl font-semibold" />`,
    preview: <LineCascadeDemo />,
    props: [
      { name: "text", type: "string", default: "—", desc: "Text to wrap and reveal line by line." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root." },
      { name: "duration", type: "number", default: "1", desc: "Per-line reveal duration in seconds." },
      { name: "stagger", type: "number", default: "0.12", desc: "Delay between lines in seconds." },
      { name: "once", type: "boolean", default: "true", desc: "Animate only the first time it enters the viewport." },
    ],
  },
  {
    slug: "liquid-morph",
    title: "Liquid Morph",
    category: "component",
    source: "components/text-animations/liquid-morph.tsx",
    extraSources: ["components/text-animations/chars.tsx"],
    tags: ["Component", "Text", "Morph"],
    text: "Cycles through words with a gooey SVG blur and displacement morph, like liquid changing shape.",
    deps: "react",
    target: "components/text-animations/",
    usage: `import { LiquidMorph } from "@/components/text-animations/liquid-morph"

<LiquidMorph words={["Fluid", "Liquid", "Motion", "Form"]} className="text-6xl font-semibold" />`,
    preview: <LiquidMorphDemo />,
    props: [
      { name: "words", type: "string[]", default: "—", desc: "Words to cycle through. Pass two or more to animate." },
      { name: "duration", type: "number", default: "1.6", desc: "Transition duration in seconds." },
      { name: "hold", type: "number", default: "1", desc: "Seconds to hold each word before morphing." },
      { name: "intensity", type: "number", default: "1", desc: "Displacement strength of the liquid effect." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root." },
    ],
  },
  {
    slug: "magnetic-letters",
    title: "Magnetic Letters",
    category: "component",
    source: "components/text-animations/magnetic-letters.tsx",
    extraSources: ["components/text-animations/chars.tsx"],
    tags: ["Component", "Text", "Pointer"],
    text: "Letters lean, drift and rotate toward the pointer with springy magnetic physics, then settle back.",
    deps: "react",
    target: "components/text-animations/",
    usage: `import { MagneticLetters } from "@/components/text-animations/magnetic-letters"

<MagneticLetters text="Come closer" radius={160} className="text-6xl font-semibold" />`,
    preview: <MagneticLettersDemo />,
    props: [
      { name: "text", type: "string", default: "—", desc: "Text whose letters react to the pointer." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root." },
      { name: "radius", type: "number", default: "120", desc: "Pointer influence radius in px." },
      { name: "intensity", type: "number", default: "0.45", desc: "Pull strength toward the pointer." },
    ],
  },
  {
    slug: "perspective-flip",
    title: "Perspective Flip",
    category: "component",
    source: "components/text-animations/perspective-flip.tsx",
    extraSources: ["components/text-animations/chars.tsx"],
    tags: ["Component", "Text", "3D"],
    text: "Flips each character in 3D perspective on viewport entry, hover or tap, staggering letters across the word.",
    deps: "motion",
    target: "components/text-animations/",
    usage: `import { PerspectiveFlip } from "@/components/text-animations/perspective-flip"

<PerspectiveFlip text="Flip the script" className="text-5xl font-semibold" />`,
    preview: <PerspectiveFlipDemo />,
    props: [
      { name: "text", type: "string", default: "—", desc: "Text to flip. Words stay unbroken and screen readers get the plain string." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root." },
      { name: "duration", type: "number", default: "0.75", desc: "Flip duration per letter in seconds." },
      { name: "stagger", type: "number", default: "0.035", desc: "Delay between letters in seconds." },
      { name: "direction", type: '"up" | "down"', default: '"up"', desc: "Direction each letter turns from." },
    ],
  },
  {
    slug: "pixel-dissolve",
    title: "Pixel Dissolve",
    category: "component",
    source: "components/text-animations/pixel-dissolve.tsx",
    extraSources: ["components/text-animations/chars.tsx"],
    tags: ["Component", "Text", "Canvas"],
    text: "Rasterizes text into a canvas and dissolves it into drifting pixels before reassembling it.",
    deps: "react",
    target: "components/text-animations/",
    usage: `import { PixelDissolve } from "@/components/text-animations/pixel-dissolve"

<PixelDissolve text="Dissolve" className="font-mono text-6xl font-bold" />`,
    preview: <PixelDissolveDemo />,
    props: [
      { name: "text", type: "string", default: "—", desc: "Text to dissolve and reassemble." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the root; font styles are read from it." },
      { name: "duration", type: "number", default: "1.8", desc: "Dissolve duration in seconds." },
      { name: "pixelSize", type: "number", default: "3", desc: "Pixel block size in CSS px." },
      { name: "intensity", type: "number", default: "1", desc: "Scatter distance multiplier." },
      { name: "onAnimationComplete", type: "() => void", default: "—", desc: "Called when the text has fully reassembled." },
    ],
  },
  {
    slug: "hero-fintech",
    title: "Hero Fintech",
    category: "block",
    source: "blocks/hero-fintech",
    tags: ["Block", "Hero"],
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
    fullPreview: (
      <div className="min-h-dvh bg-white text-neutral-950">
        <SiteHeader />
        <Hero />
        <LogoSlider />
      </div>
    ),
    props: [
      { name: "badge", type: "string", default: '"Dunepay 2.0 launching soon"', desc: "Badge text above the headline." },
      { name: "title", type: "string", default: '"Run your business calmly, pay faster always"', desc: "Main headline." },
      { name: "description", type: "string", default: '"Send invoices, split payroll..."', desc: "Supporting paragraph." },
      { name: "variant", type: '"default" | "simple"', default: '"default"', desc: '"default" shows the full hero with phone stage; "simple" shows headline and CTA only.' },
    ],
  },
  {
    slug: "portfolio-hero",
    title: "Portfolio Hero",
    category: "block",
    source: "blocks/portfolio-hero/portfolio-hero.tsx",
    tags: ["Block", "Hero", "Portfolio"],
    text: "Portfolio hero with a headline, two actions and project screenshots on a curved carousel.",
    deps: "clsx tailwind-merge",
    target: "components/portfolio-hero.tsx",
    usage: `import { PortfolioHero } from "@/components/portfolio-hero"

export default function Page() {
  return (
    <PortfolioHero
      name="Your Name"
      title="I design and build for the web"
      projects={[
        { src: "/shots/one.png", alt: "Project one", href: "/work/one" },
        { src: "/shots/two.png", alt: "Project two" },
      ]}
    />
  )
}`,
    preview: <PortfolioHeroDemo />,
    fullPreview: <PortfolioHero />,
    props: [
      { name: "name", type: "string", default: '"Your Name"', desc: "Small label above the headline." },
      { name: "title", type: "ReactNode", default: '"I design and build for the web"', desc: "Main headline." },
      { name: "description", type: "ReactNode", default: '"A few of the projects I have shipped. Swipe through, or open one to see more."', desc: "Supporting paragraph under the headline." },
      { name: "projects", type: "CurvedSlide[]", default: "SAMPLE_SLIDES", desc: "Project screenshots shown on the curved carousel, with src, alt and optional href." },
      { name: "primaryAction", type: "{ label: string; href: string }", default: '{ label: "View work", href: "#work" }', desc: "Primary action link." },
      { name: "secondaryAction", type: "{ label: string; href: string }", default: '{ label: "Contact me", href: "#contact" }', desc: "Secondary action link." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the section root." },
    ],
  },
  {
    slug: "expanding-hero",
    title: "Expanding Hero",
    category: "block",
    source: "blocks/expanding-hero/expanding-hero.tsx",
    tags: ["Block", "Hero", "Intro", "Video", "Campus"],
    text: "Animated logo intro that opens into a full-screen video hero with headline, navigation, and apply and explore actions.",
    deps: "motion",
    target: "components/expanding-hero.tsx",
    usage: `import { ExpandingHero } from "@/components/expanding-hero"

export default function Page() {
  return <ExpandingHero />
}`,
    preview: <ExpandingHeroDemo />,
    fullPreview: <ExpandingHero />,
    props: [
      { name: "mark", type: "ReactNode", default: "—", desc: "Logo mark shown in the intro and header. Any SVG or <img> works." },
      { name: "wordmark", type: "string", default: '"logoipsum"', desc: 'Name that slides out beside the mark. Pass "" if the logo already contains the name.' },
      { name: "title", type: "string", default: '"Learn it by doing"', desc: "Headline revealed after the intro opens, split into balanced stepped lines." },
      { name: "description", type: "string", default: '"Admissions for 2027 are open. Small classes, working labs and projects from the first term."', desc: "Supporting paragraph under the headline." },
      { name: "videoSrc", type: "string | string[]", default: "VIDEO", desc: "Background video URL or ordered list of sources." },
      { name: "poster", type: "string", default: "POSTER", desc: "Poster image shown until the video loads." },
      { name: "links", type: "{ label: string; href: string }[]", default: "LINKS", desc: "Navigation links in the hero header and mobile menu." },
      { name: "applyLink", type: "{ label: string; href: string }", default: '{ label: "Apply now", href: "#apply" }', desc: "Primary action shown in the header and hero content." },
      { name: "exploreLink", type: "{ label: string; href: string }", default: '{ label: "Explore courses", href: "#courses" }', desc: "Secondary action link beside the primary action." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the hero content wrapper." },
    ],
  },
  {
    slug: "shrinking-hero",
    title: "Shrinking Hero",
    category: "block",
    source: "blocks/shrinking-hero/shrinking-hero.tsx",
    tags: ["Block", "Hero", "Scroll", "Video"],
    text: "Full-screen video hero that shrinks into a rounded card on scroll, with a work gallery below.",
    deps: "motion clsx tailwind-merge",
    target: "components/shrinking-hero.tsx",
    usage: `import { ShrinkingHero } from "@/components/shrinking-hero"

export default function Page() {
  return <ShrinkingHero />
}`,
    preview: <ShrinkingHeroDemo />,
    fullPreview: <ShrinkingHero />,
    props: [
      { name: "title", type: "ReactNode", default: `"You bring the idea."`, desc: "First line of the centered headline." },
      { name: "accent", type: "ReactNode", default: `"I build it."`, desc: "Italic second line of the headline." },
      { name: "videoSrc", type: "string", default: "VIDEO", desc: "Background video URL. Muted, looping and plays inline." },
      { name: "poster", type: "string", default: "POSTER", desc: "Image shown while the video loads and for reduced motion." },
      { name: "action", type: "{ label: string; href: string }", default: '{ label: "Get started", href: "#work" }', desc: "Call-to-action link rendered under the headline." },
      { name: "sectionTitle", type: "ReactNode", default: `"From first sketch to live site"`, desc: "Heading of the work gallery section below the hero." },
      { name: "images", type: "ShrinkingHeroImage[]", default: "IMAGES", desc: "Gallery photos with src, alt and optional caption." },
      { name: "progress", type: "MotionValue<number>", default: "page scroll", desc: "Drive the shrink yourself (0 to 1) instead of page scroll, e.g. in previews." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the root." },
    ],
  },
  {
    slug: "splitly-hero",
    title: "Splitly Hero",
    category: "block",
    source: "splitly/splitly-hero.tsx",
    tags: ["Block", "Hero"],
    text: "Expense-splitting hero with a hide-on-scroll pill navbar, word-by-word masked headline reveal, store buttons, parallax phone orbit stage, and flat placeholder artwork.",
    deps: "motion lenis react-icons",
    target: "components/splitly/splitly-hero.tsx",
    usage: `import { SplitlyHero } from "@/components/splitly/splitly-hero"

export default function Page() {
  return <SplitlyHero />
}`,
    preview: <SplitlyHeroDemo />,
    fullPreview: (
      <div className="splitly-surface min-h-dvh">
        <SplitlyHero />
      </div>
    ),
    props: [
      { name: "brand", type: "string", default: '"Splitly"', desc: "Brand name shown in navbar, headline and logo." },
      { name: "links", type: '(string | { label: string; href: string })[]', default: "DEFAULT_LINKS", desc: "Navigation links. Plain strings become #anchor hrefs; objects take any href." },
      { name: "iosHref", type: "string", default: '"#"', desc: "iOS download button link." },
      { name: "androidHref", type: "string", default: '"#"', desc: "Android download button link." },
      { name: "iosIcon", type: "ReactNode", default: "<FaApple />", desc: "Custom icon for the iOS button." },
      { name: "androidIcon", type: "ReactNode", default: "<FaGooglePlay />", desc: "Custom icon for the Android button." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the section root." },
    ],
  },
  {
    slug: "splitly-how-it-works",
    title: "Splitly How It Works",
    category: "block",
    source: "splitly/splitly-how-it-works.tsx",
    tags: ["Block", "How it works"],
    text: "Three-step expense-splitting explainer with a folder tab label, clipped panel reveal, animated group, expense and settle-up artwork, and perks row.",
    deps: "motion react-icons",
    target: "components/splitly/splitly-how-it-works.tsx",
    usage: `import { SplitlyHowItWorks } from "@/components/splitly/splitly-how-it-works"

export default function Page() {
  return <SplitlyHowItWorks />
}`,
    preview: <SplitlyHowItWorksDemo />,
    fullPreview: (
      <div className="splitly-surface min-h-dvh">
        <SplitlyHowItWorks />
      </div>
    ),
    props: [
      { name: "personA", type: "string", default: "art.personA", desc: "Portrait used in the couple card and settle-up step. Defaults to built-in flat artwork." },
      { name: "personB", type: "string", default: "art.personB", desc: "Second portrait used in the couple card and settle-up step." },
      { name: "tripImage", type: "string", default: "—", desc: "Optional cover photo for the trip card in step 1." },
      { name: "coupleImage", type: "string", default: "—", desc: "Optional cover photo for the couple card in step 1." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the section root." },
    ],
  },
  {
    slug: "splitly-inside-app",
    title: "Splitly Inside App",
    category: "block",
    source: "splitly/splitly-inside-app.tsx",
    tags: ["Block", "Inside app"],
    text: "Interactive app showcase with an auto-cycling phone mock-up across overview, groups, add-expense and balances screens, tabbed accordion, and store buttons.",
    deps: "motion react-icons",
    target: "components/splitly/splitly-inside-app.tsx",
    usage: `import { SplitlyInsideApp } from "@/components/splitly/splitly-inside-app"

export default function Page() {
  return <SplitlyInsideApp />
}`,
    preview: <SplitlyInsideAppDemo />,
    fullPreview: (
      <div className="splitly-surface min-h-dvh">
        <SplitlyInsideApp />
      </div>
    ),
    props: [
      { name: "brand", type: "string", default: '"Splitly"', desc: "Brand name used in the section heading." },
      { name: "iosHref", type: "string", default: '"#"', desc: "App Store button link." },
      { name: "androidHref", type: "string", default: '"#"', desc: "Google Play button link." },
      { name: "personA", type: "string", default: "art.personA", desc: "Primary demo portrait used across the phone screens." },
      { name: "personB", type: "string", default: "art.personB", desc: "Second demo portrait used for the current user." },
      { name: "personC", type: "string", default: "art.personC", desc: "Third demo portrait used in group rows." },
      { name: "coverImage", type: "string", default: "art.beach", desc: "Cover photo for the trip group and expense screens." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the section root." },
    ],
  },
  {
    slug: "splitly-faq",
    title: "Splitly FAQ",
    category: "block",
    source: "splitly/splitly-faq.tsx",
    tags: ["Block", "FAQ"],
    text: "Splitly frequently asked questions accordion with sticky heading, masked text reveal, support email button, animated plus-to-close icons, and FAQPage JSON-LD schema.",
    deps: "motion",
    target: "components/splitly/splitly-faq.tsx",
    usage: `import { SplitlyFaq } from "@/components/splitly/splitly-faq"

export default function Page() {
  return <SplitlyFaq />
}`,
    preview: <SplitlyFaqDemo />,
    fullPreview: (
      <div className="splitly-surface min-h-dvh">
        <SplitlyFaq />
      </div>
    ),
    props: [
      { name: "brand", type: "string", default: '"Splitly"', desc: "Brand name used in the section heading." },
      { name: "items", type: "SplitlyFaqItem[]", default: "DEFAULT_FAQ", desc: "FAQ list of { q, a } entries; defaults to the Splitly placeholder questions." },
      { name: "supportEmail", type: "string", default: '"support@splitly.app"', desc: "Email address used for the support button mailto link." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the section root." },
    ],
  },
  {
    slug: "splitly-features",
    title: "Splitly Features",
    category: "block",
    source: "splitly/splitly-features.tsx",
    tags: ["Block", "Features"],
    text: "Splitly feature grid with twelve inline-stroke icon cards, Pro badge, home-screen widget mock-up, animated budget bar, and iOS/Android availability row.",
    deps: "motion react-icons",
    target: "components/splitly/splitly-features.tsx",
    usage: `import { SplitlyFeatures } from "@/components/splitly/splitly-features"

export default function Page() {
  return <SplitlyFeatures />
}`,
    preview: <SplitlyFeaturesDemo />,
    fullPreview: (
      <div className="splitly-surface min-h-dvh">
        <SplitlyFeatures />
      </div>
    ),
    props: [
      { name: "brand", type: "string", default: '"Splitly"', desc: "Brand name used in the section subheading." },
      { name: "coverImage", type: "string", default: "art.beach", desc: "Cover photo for the trip widget mock-up." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the section root." },
    ],
  },
  {
    slug: "splitly-footer",
    title: "Splitly Footer",
    category: "block",
    source: "splitly/splitly-footer.tsx",
    tags: ["Block", "Footer"],
    text: "Dark Splitly footer with brand block, link columns, language select, AI assistant links, Lenis back-to-top button, legal row, and a letter-by-letter oversized wordmark.",
    deps: "motion lenis",
    target: "components/splitly/splitly-footer.tsx",
    usage: `import { SplitlyFooter } from "@/components/splitly/splitly-footer"

export default function Page() {
  return <SplitlyFooter />
}`,
    preview: <SplitlyFooterDemo />,
    fullPreview: (
      <div className="splitly-surface">
        <SplitlyFooter />
      </div>
    ),
    props: [
      { name: "brand", type: "string", default: '"Splitly"', desc: "Brand name shown in the logo, AI row, legal line, and wordmark." },
      { name: "description", type: "string", default: '"Split expenses with friends, trips and roommates..."', desc: "Short brand description under the footer logo." },
      { name: "email", type: "string", default: '"support@splitly.app"', desc: "Support email displayed and linked with mailto." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the footer root." },
      { name: "year", type: "number", default: "current year (client)", desc: "Copyright year. Pass it explicitly for static or server-rendered pages." },
    ],
  },
  {
    slug: "features-fintech",
    title: "Features Fintech",
    category: "block",
    source: "blocks/features-fintech",
    tags: ["Block", "Features"],
    text: "Responsive fintech bento grid with animated counters, treasury chart, interactive checklist, and dark orbit showcase.",
    deps: "motion clsx tailwind-merge",
    target: "components/features-fintech/",
    usage: `import { Features, FeatureOrbit } from "@/components/features-fintech/features"

export default function Page() {
  return (
    <>
      <Features />
      <FeatureOrbit />
    </>
  )
}`,
    preview: <FeaturesFintechDemo />,
    fullPreview: (
      <div className="min-h-dvh bg-white text-neutral-950">
        <Features />
        <FeatureOrbit />
      </div>
    ),
    props: [
      { name: "eyebrow", type: "string", default: '"Key benefits"', desc: "Small badge above the Features heading." },
      { name: "title", type: "string", default: '"We are simplifying finances"', desc: "Section heading." },
      { name: "description", type: "string", default: '"Everything you need, nothing you don’t..."', desc: "Supporting copy." },
    ],
  },
  {
    slug: "pricing-fintech",
    title: "Pricing Fintech",
    category: "block",
    source: "blocks/pricing-fintech",
    tags: ["Block", "Pricing"],
    text: "Layered pricing cards with a monthly/yearly animated toggle and a bottom highlight tab peeking behind each card.",
    deps: "motion clsx tailwind-merge",
    target: "components/pricing-fintech/",
    usage: `import { Pricing } from "@/components/pricing-fintech/pricing"

export default function Page() {
  return <Pricing />
}`,
    preview: <PricingFintechDemo />,
    fullPreview: (
      <div className="min-h-dvh bg-white text-neutral-950">
        <Pricing />
      </div>
    ),
    props: [
      { name: "eyebrow", type: "string", default: '"Pricing"', desc: "Badge label above the heading." },
      { name: "title", type: "string", default: '"Simple pricing that grows with you"', desc: "Section heading." },
      { name: "description", type: "string", default: '"No hidden fees. Switch plans or cancel any time."', desc: "Supporting copy." },
      { name: "plans", type: "Plan[]", default: "PLANS", desc: "Plans array with monthly/yearly prices, features, and optional highlight tab label." },
    ],
  },
  {
    slug: "faq-fintech",
    title: "FAQ Fintech",
    category: "block",
    source: "blocks/faq-fintech",
    tags: ["Block", "FAQ"],
    text: "Two-column fintech FAQ section with sticky header and animated hairline accordion.",
    deps: "motion",
    target: "components/faq-fintech/",
    usage: `import { Faq } from "@/components/faq-fintech/faq"

export default function Page() {
  return <Faq />
}`,
    preview: <FaqFintechDemo />,
    fullPreview: (
      <div className="grid min-h-dvh place-items-center bg-[#f8f9f6] text-neutral-950">
        <div className="w-full">
          <Faq />
        </div>
      </div>
    ),
    props: [
      { name: "id", type: "string", default: '"faq"', desc: "Section anchor id." },
      { name: "eyebrow", type: "string", default: '"FAQ"', desc: "Small label above the heading." },
      { name: "title", type: "string", default: '"Frequently asked"', desc: "Main heading text." },
      { name: "accent", type: "string", default: '"questions"', desc: "Optional suffix appended to the heading." },
      { name: "description", type: "string", default: '"Everything you need to know..."', desc: "Supporting paragraph copy." },
      { name: "faqs", type: "FaqItem[]", default: "FAQ_ITEMS", desc: "FAQ entries with question and answer copy." },
      { name: "defaultOpen", type: "number | null", default: "0", desc: "Index of the item open initially (null closes all)." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the section root." },
    ],
  },
  {
    slug: "cta-fintech",
    title: "CTA Fintech",
    category: "block",
    source: "blocks/cta-fintech",
    tags: ["Block", "CTA"],
    text: "Two-column fintech CTA banner with work-email invite capture and a flush phone mockup.",
    deps: "motion",
    target: "components/cta-fintech/",
    usage: `import { Cta } from "@/components/cta-fintech/cta"

export default function Page() {
  return <Cta />
}`,
    preview: <CtaFintechDemo />,
    fullPreview: (
      <div className="grid min-h-dvh place-items-center bg-[#a3bc82] text-neutral-950">
        <div className="w-full">
          <Cta />
        </div>
      </div>
    ),
    props: [
      { name: "id", type: "string", default: '"contact"', desc: "Section anchor id." },
      { name: "title", type: "string", default: '"Run your business finances from"', desc: "Main headline text." },
      { name: "highlight", type: "string", default: '"one app."', desc: "Highlighted closing phrase in the headline." },
      { name: "description", type: "string", default: '"Send invoices, run payroll..."', desc: "Supporting paragraph copy." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the section root." },
    ],
  },
  {
    slug: "footer-fintech",
    title: "Footer Fintech",
    category: "block",
    source: "blocks/footer-fintech",
    tags: ["Block", "Footer"],
    text: "Complete fintech footer with brand logo, live status pill, navigation columns, oversized display wordmark, and legal bar.",
    deps: "motion",
    target: "components/footer-fintech/",
    usage: `import { Footer } from "@/components/footer-fintech/footer"

export default function Page() {
  return <Footer />
}`,
    preview: <FooterFintechDemo />,
    fullPreview: (
      <div className="flex min-h-dvh flex-col justify-end bg-white text-neutral-950">
        <Footer />
      </div>
    ),
    props: [
      { name: "brand", type: "string", default: '"Dunepay"', desc: "Brand name displayed in the large gradient wordmark and copyright." },
      { name: "description", type: "string", default: '"Run your business calmly..."', desc: "Short footer summary." },
      { name: "status", type: "string", default: '"All systems operational"', desc: "Live operational status badge text." },
      { name: "columns", type: "FooterColumn[]", default: "DEFAULT_COLUMNS", desc: "Footer navigation columns." },
      { name: "legal", type: "{ label: string; href: string }[]", default: "3 links", desc: "Legal bar links." },
    ],
  },
  {
    slug: "popular-fintech",
    title: "Popular Fintech",
    category: "block",
    source: "blocks/popular-fintech",
    tags: ["Block", "Showcase"],
    text: "Most popular fintech product capabilities grid with motion reveal cards.",
    deps: "motion",
    target: "components/fintech/popular.tsx",
    usage: `import { Popular } from "@/components/fintech/popular"\n\n<Popular />`,
    preview: <PopularFintechDemo />,
    fullPreview: (
      <div className="fintech-surface min-h-dvh bg-white">
        <Popular />
      </div>
    ),
  },
  {
    slug: "how-it-works-fintech",
    title: "How It Works Fintech",
    category: "block",
    source: "blocks/how-it-works-fintech",
    tags: ["Block", "Steps"],
    text: "Step-by-step fintech onboarding section with animated visual cards.",
    deps: "motion",
    target: "components/fintech/how-it-works.tsx",
    usage: `import { HowItWorks } from "@/components/fintech/how-it-works"\n\n<HowItWorks />`,
    preview: <HowItWorksFintechDemo />,
    fullPreview: (
      <div className="fintech-surface min-h-dvh bg-white">
        <HowItWorks />
      </div>
    ),
  },
  {
    slug: "developers-fintech",
    title: "Developers Fintech",
    category: "block",
    source: "blocks/developers-fintech",
    tags: ["Block", "Developers"],
    text: "Developer API showcase block with multi-language code tabs and integration cards.",
    deps: "motion",
    target: "components/fintech/developers.tsx",
    usage: `import { Developers } from "@/components/fintech/developers"\n\n<Developers />`,
    preview: <DevelopersFintechDemo />,
    fullPreview: (
      <div className="fintech-surface min-h-dvh bg-white">
        <Developers />
      </div>
    ),
  },
  {
    slug: "testimonials-fintech",
    title: "Testimonials Fintech",
    category: "block",
    source: "blocks/testimonials-fintech",
    tags: ["Block", "Testimonials"],
    text: "Customer quotes and social proof section for fintech products.",
    deps: "motion",
    target: "components/fintech/testimonials.tsx",
    usage: `import { Testimonials } from "@/components/fintech/testimonials"\n\n<Testimonials />`,
    preview: <TestimonialsFintechDemo />,
    fullPreview: (
      <div className="fintech-surface min-h-dvh bg-white">
        <Testimonials />
      </div>
    ),
  },
  {
    slug: "contact-fintech",
    title: "Contact Fintech",
    category: "block",
    source: "blocks/contact-fintech",
    tags: ["Block", "Form"],
    text: "Clean fintech sales and support contact form block.",
    deps: "motion",
    target: "components/fintech/contact-form.tsx",
    usage: `import { ContactForm } from "@/components/fintech/contact-form"\n\n<ContactForm onSubmit={(values) => console.log(values)} />`,
    preview: <ContactFintechDemo />,
    fullPreview: (
      <div className="fintech-surface grid min-h-dvh place-items-center bg-[#f4f4f4] p-8">
        <div className="w-full max-w-[780px]">
          <ContactForm />
        </div>
      </div>
    ),
    props: [
      { name: "topics", type: "string[]", default: "5 topics", desc: "Dropdown topic options." },
      { name: "onSubmit", type: "(values: ContactFormValues) => void | Promise<void>", default: "—", desc: "Called with the submitted form fields." },
      { name: "successTitle", type: "string", default: '"Thanks, {name}..."', desc: "Heading shown after submission." },
      { name: "successDescription", type: "string", default: "—", desc: "Supporting copy shown after submission." },
      { name: "className", type: "string", default: "—", desc: "Extra classes for the form container." },
    ],
  },
  {
    slug: "team-carousel-fintech",
    title: "Team Carousel Fintech",
    category: "block",
    source: "blocks/team-carousel-fintech",
    tags: ["Block", "Team"],
    text: "Interactive team member carousel block for fintech about pages.",
    deps: "motion",
    target: "components/fintech/team-carousel.tsx",
    usage: `import { TeamCarousel } from "@/components/fintech/team-carousel"\n\n<TeamCarousel />`,
    preview: <TeamCarouselFintechDemo />,
    fullPreview: (
      <div className="fintech-surface min-h-dvh bg-white py-12">
        <div className="mx-auto max-w-[1200px]">
          <TeamCarousel />
        </div>
      </div>
    ),
  },
  {
    slug: "fintech-landing",
    title: "Fintech Landing",
    category: "template",
    source: "templates/fintech-landing",
    tags: ["Template", "Fintech"],
    text: "Complete multi-page Dunepay fintech template (/, /about, /pricing, /developers, /contact) with Lenis smooth scroll, curtain page transitions, SplitText & CountUp animations, interactive hero, features bento, orbit showcase, API docs, testimonials, layered pricing, FAQ, CTA, contact form, and footer.",
    deps: "motion lenis @fontsource-variable/dm-sans @fontsource-variable/newsreader",
    target: "app/ & components/",
    usage: `import { FintechLandingTemplate } from "@/components/templates/fintech-landing/page"

export default function Page() {
  return <FintechLandingTemplate />
}`,
    preview: <FintechTemplateDemo />,
    fullPreview: <FintechLandingTemplate />,
  },
  {
    slug: "splitly-landing",
    title: "Splitly Landing",
    category: "template",
    source: "templates/splitly-landing",
    tags: ["Template", "Splitly"],
    text: "Complete multi-page Splitly template (/, /about) with root layout, Instrument Sans, Lenis smooth scroll, scroll progress bar, masked word-by-word reveals, clipped panel entrances, page transition curtain, sticky hide-on-scroll navbar, interactive app showcase, features grid, FAQ accordion, and dark footer.",
    deps: "lenis motion react-icons",
    target: "app/ & components/",
    usage: `import { SplitlyLandingTemplate } from "@/components/templates/splitly-landing/page"

export default function Page() {
  return <SplitlyLandingTemplate />
}

// Embedded preview without smooth scroll / page transition overlay:
// <SplitlyLandingTemplate interactive={false} />`,
    preview: <SplitlyTemplateDemo />,
    fullPreview: <SplitlyLandingTemplate />,
    props: [
      { name: "brand", type: "string", default: '"Splitly"', desc: "Brand name shown across the hero, app section, FAQ, footer and transition curtain." },
      { name: "interactive", type: "boolean", default: "true", desc: "Includes Lenis smooth scroll, page transition provider, scroll progress and intro curtain. Set false for embedded previews." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the template root." },
    ],
  },
  {
    slug: "axon-agents",
    title: "Axon Agents",
    category: "template",
    source: "axon",
    tags: ["Template", "AI", "Agents"],
    text: "Complete single-page Axon Agents AI platform template with sticky nav, drafting-seam sections, interactive feature tabs, mission-control metrics, isometric agent mesh artwork, pricing tiers, dual-row testimonial marquee, FAQ accordion, CTA, and an oversized gradient footer wordmark.",
    deps: "lenis motion @fontsource/open-sauce-sans",
    target: "app/ & components/axon/",
    usage: `import { AxonAgentsTemplate } from "@/components/templates/axon-agents/page"

export default function Page() {
  return <AxonAgentsTemplate />
}

// Embedded preview without Lenis smooth scroll:
// <AxonAgentsTemplate interactive={false} />`,
    preview: <AxonTemplateDemo />,
    fullPreview: <AxonAgentsTemplate />,
    props: [
      { name: "interactive", type: "boolean", default: "true", desc: "Enables Lenis smooth scroll with anchor handling. Set false for embedded previews." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the template root." },
    ],
  },
  {
    slug: "ganesh-glass-house",
    title: "Ganesh Glass House",
    category: "template",
    source: "templates/ganesh-glass-house",
    extraSources: ["ganesh-glass-house"],
    tags: ["Template", "Glass", "Local Business"],
    text: "Complete multi-page Ganesh Glass House showroom & building materials template (/, /about, /products, /gallery, /contact, /privacy) with light and dark themes, scroll-reveal animations, service tabs, product and gallery filters, commercial/residential switcher, FAQ accordion, quote form that opens WhatsApp, review cards, embedded map and generated Open Graph, Twitter and app icon metadata.",
    deps: "next",
    target: "app/ & components/ganesh-glass-house/ & public/",
    cssImport: "../components/ganesh-glass-house/ganesh-glass-house.css",
    usage: `import { GaneshGlassHouseTemplate } from "@/components/templates/ganesh-glass-house/page"

export default function Page() {
  return <GaneshGlassHouseTemplate />
}

// Embedded preview without JS-driven interactions:
// <GaneshGlassHouseTemplate interactive={false} />`,
    preview: <GaneshGlassHouseTemplateDemo />,
    fullPreview: <GaneshGlassHouseTemplate />,
    props: [
      { name: "interactive", type: "boolean", default: "true", desc: "Enables JS-driven interactions, scroll reveals and the scroll progress bar. Set false for embedded previews." },
      { name: "className", type: "string", default: '""', desc: "Extra classes for the template root." },
    ],
  },
];

export const componentItems = items.filter((item) => item.category === "component");
export const blockItems = items.filter((item) => item.category === "block");
export const templateItems = items.filter((item) => item.category === "template");
