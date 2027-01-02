"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type ReactNode } from "react";
import { GalleryEngine, VARIANTS, type EngineOptions, type GalleryItem, type Preset, type Variant } from "./gallery-engine";
import "./infinite-gallery.css";

export type { GalleryItem, Preset, Variant };
export type GalleryMode = "infinite" | "masonry";

export type GalleryHandle = {
  scrollTo: (index: number) => void;
  open: (index: number) => void;
  close: () => void;
  pause: () => void;
  play: () => void;
};

export type ControlsState = {
  variant: Variant | Partial<Preset>;
  setVariant: (v: Variant) => void;
  mode: GalleryMode;
  setMode: (m: GalleryMode) => void;
};

export type ViewerState = {
  item: GalleryItem;
  index: number;
  next: () => void;
  prev: () => void;
  close: () => void;
};

export type InfiniteGalleryProps = Omit<EngineOptions, "variant" | "mode"> & {
  /** controlled: pair with onVariantChange */
  variant?: Variant | Partial<Preset>;
  defaultVariant?: Variant | Partial<Preset>;
  onVariantChange?: (v: Variant) => void;
  /** controlled: pair with onModeChange */
  mode?: GalleryMode;
  defaultMode?: GalleryMode;
  onModeChange?: (m: GalleryMode) => void;
  showControls?: boolean;
  /** replace the built-in pills */
  renderControls?: (state: ControlsState) => ReactNode;
  /** replace the built-in bar of the opened view */
  renderViewer?: (state: ViewerState) => ReactNode;
  className?: string;
};

const NAMES = Object.keys(VARIANTS) as Variant[];
const label = (s: string) => s[0].toUpperCase() + s.slice(1);

/** Fills its parent, so give the parent a height. */
export const InfiniteGallery = forwardRef<GalleryHandle, InfiniteGalleryProps>(function InfiniteGallery(props, ref) {
  const {
    items, variant: variantProp, defaultVariant = "depth", onVariantChange,
    mode: modeProp, defaultMode = "infinite", onModeChange,
    showControls = true, renderControls, renderViewer, className = "",
    scrollMode, columns, gap, radius, speed, smear, background, maxTextureSize,
  } = props;

  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<GalleryEngine | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [innerVariant, setInnerVariant] = useState(defaultVariant);
  const [innerMode, setInnerMode] = useState(defaultMode);
  const [opened, setOpened] = useState<{ item: GalleryItem; index: number } | null>(null);
  const [pill, setPill] = useState({ x: 0, w: 0 });
  const [failed, setFailed] = useState(false);
  const latest = useRef(props);
  latest.current = props;

  const variant = variantProp ?? innerVariant;
  const mode = modeProp ?? innerMode;
  const setVariant = (v: Variant) => { setInnerVariant(v); onVariantChange?.(v); };
  const setMode = (m: GalleryMode) => { setInnerMode(m); onModeChange?.(m); };

  // only pass what was set, so the engine defaults survive
  const options = Object.fromEntries(
    Object.entries({ items, scrollMode, columns, gap, radius, speed, smear, background, maxTextureSize })
      .filter(([, v]) => v !== undefined),
  ) as Partial<EngineOptions>;

  useEffect(() => {
    try {
      engine.current = new GalleryEngine(canvas.current!, {
        ...options, items, variant, mode,
        onOpen: (item, index) => {
          if (!returnFocus.current) returnFocus.current = document.activeElement as HTMLElement | null;
          setOpened({ item, index });
          latest.current.onOpen?.(item, index);
        },
        onClose: () => {
          setOpened(null);
          returnFocus.current?.focus({ preventScroll: true });
          returnFocus.current = null;
          latest.current.onClose?.();
        },
        onError: (item, index) => latest.current.onError?.(item, index),
      });
    } catch (error) {
      console.warn("InfiniteGallery: falling back to a plain grid.", error);
      setFailed(true);
    }
    return () => { engine.current?.destroy(); engine.current = null; };
    // the engine is created once; later changes go through set()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // a string key, so an inline variant object does not restart anything
  const variantKey = JSON.stringify(variant);
  useEffect(() => {
    engine.current?.set({ ...options, variant, mode });
  }, [variantKey, mode, items, scrollMode, columns, gap, radius, speed, smear, background, maxTextureSize]); // eslint-disable-line react-hooks/exhaustive-deps

  useImperativeHandle(ref, () => ({
    scrollTo: (i) => engine.current?.scrollTo(i),
    open: (i) => engine.current?.open(i),
    close: () => engine.current?.close(),
    pause: () => engine.current?.pause(),
    play: () => engine.current?.play(),
  }), []);

  const isOpen = opened !== null;
  useEffect(() => { if (isOpen) closeButton.current?.focus({ preventScroll: true }); }, [isOpen]);

  // slide the white pill under the active tab
  useEffect(() => {
    const row = tabs.current;
    const measure = () => {
      const el = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
      setPill(el ? { x: el.offsetLeft, w: el.offsetWidth } : { x: 0, w: 0 });
    };
    measure();
    if (!row) return;
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    return () => ro.disconnect();
  }, [variantKey, mode, showControls]);

  if (failed) {
    return (
      <div className={`ig ig-grid ${className}`}>
        {items.map((item, i) => {
          const src = typeof item.src === "string" ? item.src
            : item.src instanceof HTMLImageElement ? item.src.src : item.src.toDataURL();
          const media = item.type === "video"
            ? <video src={src} muted loop playsInline controls />
            : <img src={src} alt={item.alt ?? ""} loading="lazy" />;
          return item.href ? <a key={i} href={item.href}>{media}</a> : <div key={i}>{media}</div>;
        })}
      </div>
    );
  }

  const viewer: ViewerState | null = opened && {
    ...opened,
    next: () => engine.current?.step(1),
    prev: () => engine.current?.step(-1),
    close: () => engine.current?.close(),
  };

  return (
    <div
      className={`ig ${className}`}
      onKeyDown={(e) => {
        if (!viewer) return;
        if (e.key === "Escape") viewer.close();
        if (e.key === "ArrowRight") viewer.next();
        if (e.key === "ArrowLeft") viewer.prev();
      }}
    >
      <canvas ref={canvas} tabIndex={0} role="img" aria-label="Image gallery" />

      {renderControls
        ? renderControls({ variant, setVariant, mode, setMode })
        : showControls && (
          <>
            <div className={`ig-mode ${opened ? "ig-away" : ""}`}>
              {(["masonry", "infinite"] as const).map((m) => (
                <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>
                  {m === "masonry" ? "Masonry" : "3D Infinite"}
                </button>
              ))}
            </div>
            {mode === "infinite" && (
              <div ref={tabs} className={`ig-tabs ${opened ? "ig-away" : ""}`}>
                <span className="ig-pill" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} />
                {NAMES.map((v) => (
                  <button key={v} type="button" aria-pressed={variant === v} onClick={() => setVariant(v)}>
                    {label(v)}
                  </button>
                ))}
              </div>
            )}
          </>
        )}

      {/* keyboard and screen reader route to every item */}
      <ul className="ig-sr" aria-label="Gallery items">
        {items.map((item, i) => (
          <li key={i}>
            <button type="button" onFocus={() => engine.current?.scrollTo(i)} onClick={() => engine.current?.open(i)}>
              {item.alt || `Item ${i + 1}`}
            </button>
          </li>
        ))}
      </ul>

      {viewer && (renderViewer ? renderViewer(viewer) : (
        <div className="ig-view" role="dialog" aria-label={viewer.item.alt || "Opened image"}>
          <button type="button" aria-label="Previous image" onClick={viewer.prev}>‹</button>
          <span>{viewer.item.caption ?? viewer.item.alt}</span>
          {viewer.item.href && <a href={viewer.item.href}>Visit</a>}
          <button type="button" aria-label="Next image" onClick={viewer.next}>›</button>
          <button ref={closeButton} type="button" aria-label="Close" onClick={viewer.close}>✕</button>
        </div>
      ))}
    </div>
  );
});

export default InfiniteGallery;
