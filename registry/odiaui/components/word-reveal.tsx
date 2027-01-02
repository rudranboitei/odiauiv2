"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type RevealMedia = { src: string; alt: string };
export type WordRevealVariant = "follow" | "inline" | "backdrop";

export type WordRevealProps = {
  /** Wrap linked words in braces: "Start with {coffee}." */
  text: string;
  media: Record<string, RevealMedia>;
  variant?: WordRevealVariant;
  className?: string;
  /** Swap in next/image or anything else. */
  renderImage?: (media: RevealMedia) => ReactNode;
};

const defaultImage = ({ src, alt }: RevealMedia) => <img src={src} alt={alt} className="size-full object-cover" />;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(v, max));
const EASE = [0.7, 0, 0.2, 1] as const;

export function WordReveal({ text, media, variant = "follow", className = "", renderImage = defaultImage }: WordRevealProps) {
  const root = useRef<HTMLDivElement>(null);
  const pointer = useRef("mouse");
  const [active, setActive] = useState<{ id: string; key: string } | null>(null);
  const [width, setWidth] = useState(360);
  const reduced = useReducedMotion();
  /** Last shown image, so the backdrop can fade out without blanking first. */
  const [last, setLast] = useState("");
  const timer = useRef<number | undefined>(undefined);
  // A short delay stops the UI flashing while the pointer moves between words.
  const closeSoon = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(null), 160);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 28 });
  const springY = useSpring(y, { stiffness: 260, damping: 28 });
  const tilt = useTransform(useVelocity(springX), [-1800, 0, 1800], [-10, 0, 10]);

  /** Keeps the card inside the component, flipping below when there is no room above. */
  const place = (cx: number, top: number, bottom: number, jump = false) => {
    const box = root.current!.getBoundingClientRect();
    const w = Math.min(360, box.width * 0.74);
    const h = w * 0.75;
    const nextX = clamp(cx - box.left - w / 2, 0, box.width - w);
    const nextY = (top - h - 16 < 8 ? bottom + 16 : top - h - 16) - box.top;
    setWidth(w);
    x.set(nextX);
    y.set(nextY);
    if (jump) {
      springX.jump(nextX);
      springY.jump(nextY);
    }
  };

  const anchor = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    place(r.left + r.width / 2, r.top, r.bottom, true);
  };

  useEffect(() => {
    if (!active) return;
    const close = () => setActive(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && close();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", close, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", close);
    };
  }, [active]);

  const current = active ? media[active.key] : undefined;
  const parts = text.split(/\{([^}]+)\}/g);

  return (
    <div ref={root} className={`relative isolate p-6 sm:p-10 ${className}`}>
      {variant === "backdrop" && (
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit] transition-opacity duration-500 ${current ? "opacity-100" : "opacity-0"}`}
        >
          {/* All images stay mounted, so none has to decode mid-hover. The old one stays solid under the new one. */}
          {Object.entries(media).map(([key, item]) => (
            <div
              key={key}
              className={`absolute inset-0 transition-opacity ease-out ${last === key ? "z-1 opacity-100 duration-500" : "opacity-0 delay-500 duration-0"}`}
            >
              {renderImage(item)}
            </div>
          ))}
          <div className="absolute inset-0 z-2 bg-black/55" />
        </div>
      )}

      <p className={`text-pretty text-3xl font-medium leading-snug tracking-tight transition-colors sm:text-5xl lg:text-6xl ${variant === "backdrop" && current ? "text-white" : ""}`}>
        {parts.map((part, i) => {
          // Plain text: leading punctuation is rendered with the word before it.
          if (i % 2 === 0) return <span key={i}>{i ? part.replace(/^[.,!?;:]+/, "") : part}</span>;
          const id = `${part}-${i}`;
          const item = media[part];
          const punctuation = parts[i + 1]?.match(/^[.,!?;:]+/)?.[0];
          if (!item) return <span key={i}>{part}{punctuation}</span>;
          const isActive = active?.id === id;
          const open = () => {
            window.clearTimeout(timer.current);
            setLast(part);
            setActive({ id, key: part });
          };
          return (
            <span key={i} className="whitespace-nowrap">
              <button
                type="button"
                aria-expanded={isActive}
                onPointerDown={(e) => (pointer.current = e.pointerType)}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  if (variant === "follow") place(e.clientX, e.clientY, e.clientY, !active);
                  else anchor(e.currentTarget);
                  open();
                }}
                onPointerMove={(e) => {
                  if (e.pointerType === "mouse" && variant === "follow") place(e.clientX, e.clientY, e.clientY);
                }}
                onPointerLeave={(e) => e.pointerType === "mouse" && closeSoon()}
                onFocus={(e) => {
                  if (!e.currentTarget.matches(":focus-visible")) return;
                  anchor(e.currentTarget);
                  open();
                }}
                onBlur={() => setActive(null)}
                onClick={(e) => {
                  // Mouse users already have it open on hover.
                  if (e.detail && pointer.current === "mouse") return;
                  anchor(e.currentTarget);
                  if (isActive) setActive(null);
                  else open();
                }}
                className={`cursor-pointer font-bold underline decoration-[0.05em] underline-offset-[0.16em] transition-[opacity,text-decoration-color] focus-visible:outline-2 focus-visible:outline-offset-4 ${isActive ? "decoration-current" : "decoration-current/30"} ${active && !isActive ? "opacity-30" : ""}`}
              >
                {part}
                {variant === "inline" && (
                  <motion.span
                    aria-hidden
                    animate={{ width: "1.3em", rotate: isActive && !reduced ? -6 : 0, scale: isActive ? 1.1 : 1 }}
                    className="ml-[0.18em] inline-block h-[0.85em] overflow-hidden rounded-full align-[-0.08em]"
                  >
                    {renderImage({ ...item, alt: "" })}
                  </motion.span>
                )}
              </button>
              {punctuation}
            </span>
          );
        })}
      </p>

      <AnimatePresence>
        {variant !== "backdrop" && current && active && (
          <motion.div
            key="card"
            initial={{ clipPath: "inset(50% 50% 50% 50% round 16px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 16px)" }}
            exit={{ clipPath: "inset(50% 50% 50% 50% round 16px)" }}
            transition={{ duration: reduced ? 0 : 0.45, ease: EASE }}
            style={{ x: reduced ? x : springX, y: reduced ? y : springY, rotate: reduced || variant !== "follow" ? 0 : tilt, width }}
            className="pointer-events-none absolute left-0 top-0 z-10 aspect-4/3 overflow-hidden"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={active.key}
                initial={{ opacity: 0, scale: reduced ? 1 : 1.2 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                {renderImage(current)}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
      <span aria-live="polite" className="sr-only">{current ? `Showing image: ${current.alt}` : ""}</span>
    </div>
  );
}

export default WordReveal;
