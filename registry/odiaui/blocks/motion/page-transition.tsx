"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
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

const EASE = [0.76, 0, 0.24, 1] as const;
const HEADER_OFFSET = -88;

type Ctx = {
  hasProvider: boolean;
  /** Go to a route with the curtain, or smooth-scroll to a #hash on the current page. */
  navigate: (href: string) => void;
  /** Seconds the new page should wait before its entrance animation, so it lines up with the curtain lifting. */
  entryDelay: () => number;
};

const TransitionContext = createContext<Ctx>({
  hasProvider: false,
  navigate: () => {},
  entryDelay: () => 0,
});
export const usePageTransition = () => useContext(TransitionContext);

type Phase = "idle" | "cover" | "reveal";

function CurtainLogo({ brand = "Dunepay" }: { brand?: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-display text-2xl font-medium tracking-[-0.02em] text-white">
      <svg aria-hidden viewBox="0 0 28 28" className="size-[30px]">
        <path d="M2 20c5-9 9-9 13-3s8 2 11-6v13H2z" fill="currentColor" />
        <circle cx="20" cy="8" r="4" fill="currentColor" />
      </svg>
      <span>{brand}</span>
    </span>
  );
}

export function PageTransitionProvider({
  children,
  brand = "Dunepay",
}: {
  children: ReactNode;
  brand?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const reduce = useReducedMotion();

  const [phase, setPhase] = useState<Phase>("idle");
  const target = useRef<string | null>(null);
  const viaCurtain = useRef(false);
  const pushed = useRef(false);

  const scrollToHash = useCallback(
    (hash: string, immediate = false) => {
      if (!hash) return lenis?.scrollTo(0, { immediate: true, force: true });
      const el = document.querySelector(hash);
      if (el) lenis?.scrollTo(el as HTMLElement, { offset: HEADER_OFFSET, immediate, duration: 1.4 });
    },
    [lenis],
  );

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      const samePath = url.pathname === window.location.pathname;

      if (samePath) {
        if (url.hash) {
          if (lenis) scrollToHash(url.hash);
          else document.querySelector(url.hash)?.scrollIntoView({ behavior: "smooth" });
        } else {
          if (lenis) lenis.scrollTo(0, { duration: 1.2 });
          else window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }
      if (reduce) {
        router.push(url.pathname + url.search + url.hash);
        return;
      }
      if (phase !== "idle") return;
      target.current = url.pathname + url.search + url.hash;
      viaCurtain.current = true;
      pushed.current = false;
      setPhase("cover");
    },
    [lenis, phase, reduce, router, scrollToHash],
  );

  // Route actually changed while covered: jump to the top (or hash) and lift the curtain.
  useEffect(() => {
    if (phase !== "cover" || !pushed.current) return;
    const hash = target.current?.split("#")[1];
    lenis?.scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (hash) scrollToHash(`#${hash}`, true);
        setPhase("reveal");
      }),
    );
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Never leave the visitor stuck behind the curtain.
  useEffect(() => {
    if (phase !== "cover") return;
    const t = setTimeout(() => setPhase("reveal"), 5000);
    return () => clearTimeout(t);
  }, [phase]);

  const entryDelay = useCallback(() => (viaCurtain.current ? 0.5 : 0.05), []);

  return (
    <TransitionContext.Provider value={{ hasProvider: true, navigate, entryDelay }}>
      {children}
      <motion.div
        aria-hidden
        initial={false}
        animate={phase}
        variants={{
          idle: { y: "100%", transition: { duration: 0 } },
          cover: { y: "0%", transition: { duration: 0.65, ease: EASE } },
          reveal: { y: "-100%", transition: { duration: 0.75, ease: EASE } },
        }}
        onAnimationComplete={(def) => {
          if (def === "cover" && target.current && !pushed.current) {
            pushed.current = true;
            router.push(target.current);
          }
          if (def === "reveal") setPhase("idle");
        }}
        className={`fixed inset-0 z-[100] grid place-items-center bg-[#27401f] text-white ${phase === "idle" ? "pointer-events-none" : "pointer-events-auto"}`}
      >
        <motion.div
          initial={false}
          animate={{ opacity: phase === "cover" ? 1 : 0 }}
          transition={{ duration: 0.3, delay: phase === "cover" ? 0.25 : 0 }}
        >
          <CurtainLogo brand={brand} />
        </motion.div>
      </motion.div>
    </TransitionContext.Provider>
  );
}

type LinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** Drop-in <a>. Internal routes get the curtain, #hashes get Lenis smooth scroll, external links are untouched. */
export function TLink({ href, onClick, children, ...rest }: LinkProps) {
  const { hasProvider, navigate } = usePageTransition();
  const internal = href.startsWith("/") || href.startsWith("#");

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || !internal || !hasProvider) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
