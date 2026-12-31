"use client";

import { useRef } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "motion/react";
import { AUTHOR_URL } from "@/lib/seo";
import { OdiaUILogo } from "./icons";
import { AccentLetter } from "./footer/accent-letter";
import { Clock } from "./footer/clock";
import { footer, type FooterItem } from "./footer/data";
import { FallingCats } from "./footer/falling-cats";
import { tick } from "./footer/tick";

const heading = "mb-3 text-[13px] text-muted-foreground/70";
const quiet = "text-[13px] text-muted-foreground transition-colors hover:text-fg";

function FooterItemLink({
  item,
  className,
  children,
}: {
  item: FooterItem;
  className: string;
  children: React.ReactNode;
}) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className}>
      {children}
    </Link>
  );
}

export function SiteFooter() {
  const cats = useRef<{ reset: () => void }>(null);

  return (
    <MotionConfig reducedMotion="user">
      <footer className="border-t border-line bg-bg pt-14 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          className="mx-auto grid max-w-[1000px] grid-cols-1 gap-10 px-5 md:grid-cols-[1.1fr_1.4fr_0.6fr]"
        >
          <div>
            <Link href="/" aria-label="odiaui home" className="inline-flex items-center gap-2.5 text-fg">
              <OdiaUILogo className="h-6 w-auto" />
              <span className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                MIT
              </span>
            </Link>
            <p className="mt-3 max-w-72 text-[14px] leading-relaxed text-muted-foreground">
              {footer.about}
            </p>
            <Link
              href="/docs/installation"
              className="mt-4 inline-block text-[14px] text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
            >
              Get started
            </Link>
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted-foreground/80">
              <span>Open source · MIT</span>
              <span aria-hidden="true">·</span>
              <Clock timeZone={footer.timeZone} />
            </p>
          </div>

          <nav aria-label={footer.libraryTitle}>
            <h2 className={heading}>{footer.libraryTitle}</h2>
            <ul>
              {footer.library.map((item) => (
                <li key={item.name} className="border-b border-line/70 last:border-0">
                  <Link
                    href={item.href}
                    className="group flex w-full items-center justify-between gap-3 py-2.5 text-left"
                  >
                    <span>
                      <span className="block text-[15px] font-medium text-fg">{item.name}</span>
                      <span className="block text-[13px] text-muted-foreground">{item.about}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-muted-foreground/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                    >
                      ↗
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={footer.linksTitle}>
            <h2 className={heading}>{footer.linksTitle}</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
              {footer.links.map((item) => (
                <li key={item.name}>
                  <FooterItemLink
                    item={item}
                    className="text-[15px] text-fg/90 underline-offset-4 transition-colors hover:text-fg hover:underline"
                  >
                    {item.name}
                  </FooterItemLink>
                </li>
              ))}
            </ul>
          </nav>
        </motion.div>

        <div className="relative mt-6">
          {/* The signature sits behind the pile. */}
          {/* <p
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-8 text-center text-[clamp(88px,20vw,220px)] leading-none font-medium tracking-widest text-accent/15 select-none"
          >
            <AccentLetter>{footer.wordmark.initial}</AccentLetter>
            {footer.wordmark.rest}
          </p> */}
          <FallingCats ref={cats} />
        </div>

        <div className="border-t border-line pt-4">
          <div className="mx-auto flex max-w-[1000px] flex-col items-center justify-between gap-3 px-5 sm:flex-row">
            <p className="text-[13px] text-muted-foreground">
              © 2026 <strong className="font-semibold text-fg">odiaui</strong> · Built by{" "}
              <a
                href={AUTHOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
              >
                Rudran Boitei
              </a>
            </p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                className={quiet}
                onClick={() => {
                  tick();
                  cats.current?.reset();
                }}
              >
                {footer.dropAgain}
              </button>
              <button
                type="button"
                className={quiet}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              >
                {footer.toTop}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
