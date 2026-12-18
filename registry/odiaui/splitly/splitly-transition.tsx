"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { EASE, PageReadyContext } from "./splitly-motion";

/* ------------------------------------------------------------------ */
/* Page transitions                                                     */
/*                                                                      */
/*  click a <TransitionLink>  ->  a flat panel rises and covers the     */
/*  page  ->  router.push  ->  new route renders underneath  ->  the    */
/*  panel lifts away. The same panel plays once when the site loads.    */
/*                                                                      */
/*  Reduced motion: no panel, links navigate normally.                  */
/* ------------------------------------------------------------------ */

type Phase = "intro" | "idle" | "covering" | "covered" | "revealing";

const TransitionContext = createContext<{ navigate: (href: string) => void }>({
  navigate: () => {},
});

export const usePageTransition = () => useContext(TransitionContext);

export function PageTransitionProvider({
  children,
  brand = "Splitly",
  intro = true,
}: {
  children: ReactNode;
  brand?: string;
  /** play the cover once when the site first loads */
  intro?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const lenis = useLenis();

  const [phase, setPhaseState] = useState<Phase>(intro ? "intro" : "idle");
  const phaseRef = useRef<Phase>(phase);
  const pending = useRef<string | null>(null);
  const lastPath = useRef(pathname);

  const setPhase = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhaseState(next);
  }, []);

  /* intro: wait for fonts, hold the brand for a beat, then lift */
  useEffect(() => {
    if (phase !== "intro") return;
    if (reduce) {
      setPhase("idle");
      return;
    }
    const lift = () => setPhase("revealing");
    let hold = 0;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        hold = window.setTimeout(lift, 650);
      });
    } else {
      hold = window.setTimeout(lift, 900);
    }
    const safety = window.setTimeout(lift, 2800);
    return () => {
      window.clearTimeout(hold);
      window.clearTimeout(safety);
    };
  }, [phase, reduce, setPhase]);

  /* the new route has rendered: jump to top and lift the panel */
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });
    if (phaseRef.current === "covered" || phaseRef.current === "covering") {
      setPhase("revealing");
    }
  }, [pathname, lenis, setPhase]);

  /* never leave the page covered if navigation stalls */
  useEffect(() => {
    if (phase !== "covered") return;
    const t = window.setTimeout(() => setPhase("revealing"), 4000);
    return () => window.clearTimeout(t);
  }, [phase, setPhase]);

  const navigate = useCallback(
    (href: string) => {
      if (reduce) {
        router.push(href);
        return;
      }
      if (phaseRef.current !== "idle") return;
      pending.current = href;
      setPhase("covering");
    },
    [reduce, router, setPhase],
  );

  const ready = phase === "idle" || phase === "revealing";

  return (
    <TransitionContext.Provider value={{ navigate }}>
      <PageReadyContext.Provider value={ready}>
        {children}
        {phase !== "idle" && (
          <Curtain
            brand={brand}
            phase={phase}
            onCovered={() => {
              if (phaseRef.current !== "covering") return;
              setPhase("covered");
              if (pending.current) router.push(pending.current);
            }}
            onDone={() => {
              if (phaseRef.current === "revealing") setPhase("idle");
            }}
          />
        )}
      </PageReadyContext.Provider>
    </TransitionContext.Provider>
  );
}

function Curtain({
  brand,
  phase,
  onCovered,
  onDone,
}: {
  brand: string;
  phase: Phase;
  onCovered: () => void;
  onDone: () => void;
}) {
  // an intro starts already covering the screen; a navigation starts below it
  const startY = useRef(phase === "intro" ? "0%" : "100%").current;
  const lifting = phase === "revealing";

  return (
    <motion.div
      aria-hidden
      className="curtain fixed inset-0 z-[100] grid place-items-center bg-ink text-white"
      initial={{ y: startY }}
      animate={{ y: lifting ? "-100%" : "0%" }}
      transition={{
        duration: lifting ? 0.85 : 0.7,
        ease: EASE.inOut,
      }}
      onAnimationComplete={() => {
        if (phase === "covering") onCovered();
        if (phase === "revealing") onDone();
      }}
    >
      <motion.div
        className="flex items-center gap-3"
        initial={{ opacity: startY === "0%" ? 1 : 0, y: startY === "0%" ? 0 : 14 }}
        animate={{ opacity: lifting ? 0 : 1, y: 0 }}
        transition={{ duration: 0.45, delay: lifting ? 0 : 0.3, ease: EASE.out }}
      >
        <svg viewBox="0 0 22 22" className="size-9" aria-hidden>
          <rect width="22" height="22" rx="6" fill="#ef6a45" />
          <path d="M11 4.5a6.5 6.5 0 1 0 0 13z" fill="#fff" />
          <path d="M11 4.5a6.5 6.5 0 0 1 0 13z" fill="#fff" opacity=".45" />
        </svg>
        <span className="text-3xl font-medium tracking-tight">{brand}</span>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Link                                                                 */
/* ------------------------------------------------------------------ */

/**
 * Drop-in replacement for next/link.
 *  - other pages: plays the page transition
 *  - "#section": smooth-scrolls there with Lenis
 *  - external, new-tab and modified clicks: untouched
 */
export function TransitionLink({
  href,
  onClick,
  children,
  ...rest
}: ComponentProps<typeof Link>) {
  const { navigate } = usePageTransition();
  const pathname = usePathname();
  const lenis = useLenis();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (typeof href !== "string" || rest.target === "_blank") return;
    if (/^(https?:|mailto:|tel:)/.test(href)) return;

    if (href.startsWith("#")) {
      if (href.length < 2) return;
      const el = document.querySelector<HTMLElement>(href);
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el, { offset: -72, duration: 1.3 });
      else el.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const path = href.split(/[?#]/)[0] || pathname;
    if (path === pathname) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
