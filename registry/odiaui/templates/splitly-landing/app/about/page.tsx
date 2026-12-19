import type { Metadata } from "next";
import { SplitlyFooter, SplitlyNav } from "@/components/splitly";
import { TransitionLink } from "@/components/splitly/splitly-transition";
import { RevealText, Mask } from "@/components/splitly/splitly-motion";

export const metadata: Metadata = { title: "About · Splitly" };

const LINKS = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "The app", href: "/#app" },
  { label: "FAQs", href: "/#faq" },
  { label: "About", href: "/about" },
];

/* A second route, so the page transition has somewhere to go. */
export default function About() {
  return (
    <>
      <main className="bg-paper pb-24 pt-36 md:pb-36 md:pt-48">
        <SplitlyNav links={LINKS} />
        <div className="page-container">
          <RevealText as="h1" className="type-display max-w-[16ch]">
            Money between friends should be the easy part.
          </RevealText>
          <Mask delay={0.3} className="mt-8 max-w-[36rem]">
            <p className="type-lead text-sub">
              Splitly started on a trip where nobody could remember who paid for the last dinner.
              We wanted one calm place to log it, split it and move on. Replace this page with your
              own story.
            </p>
          </Mask>
          <Mask delay={0.4} className="mt-10">
            <TransitionLink
              href="/"
              className="type-label inline-flex h-12 items-center rounded-full bg-ink px-6 text-white transition-colors duration-200 hover:bg-accent"
            >
              Back to home
            </TransitionLink>
          </Mask>
        </div>
      </main>
      <SplitlyFooter className="sheet" />
    </>
  );
}
