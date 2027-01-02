"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useAnimationFrame,
  type MotionValue,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";

export type OdaiuiGalleryImage = { src: string; alt: string; caption?: string };
export type OdaiuiGalleryHeadline = { top: string; accent: string };
export type OdaiuiGalleryFormation = "halo" | "orbit" | "tunnel";

export type OdaiuiGalleryProps = {
  images: OdaiuiGalleryImage[];
  /** One headline per formation, in order. */
  headlines?: OdaiuiGalleryHeadline[];
  /** Which layouts to scroll through, and in what order. */
  formations?: OdaiuiGalleryFormation[];
  /** Number of cards, up to 24. Images repeat if there are fewer. */
  count?: number;
  /** Idle rotation speed. 0 stops it. */
  speed?: number;
  /** 3D depth and blur strength, 0 to 1.5. */
  depth?: number;
  /** Total scroll length of the section. */
  scrollLength?: string;
  /** Pass this when the gallery sits inside its own scrolling element. */
  scrollContainer?: RefObject<HTMLElement | null>;
  showControls?: boolean;
  className?: string;
  titleClassName?: string;
};

const DEFAULT_HEADLINES: OdaiuiGalleryHeadline[] = [
  { top: "Every idea", accent: "deserves" },
  { top: "a little", accent: "depth" },
  { top: "and its own", accent: "orbit" },
];
const DEFAULT_FORMATIONS: OdaiuiGalleryFormation[] = ["halo", "orbit", "tunnel"];
const LABELS: Record<OdaiuiGalleryFormation, string> = { halo: "Halo", orbit: "Orbit", tunnel: "Tunnel" };

const FOCAL = 1300;
const RAD = Math.PI / 180;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/* ───────────── formations ───────────── */
type Pose = { x: number; y: number; z: number; rz: number; rx: number; ry: number; o: number };
type Spin = { p: number; drift: number; drag: number };

const formationMath: Record<OdaiuiGalleryFormation, (i: number, n: number, s: Spin) => Pose> = {
  halo(i, _n, s) {
    const ring = Math.floor(i / 8) % 3;
    const [r, offset, turn] = [[300, 12, 300], [448, 8, -330], [605, 16, 220]][ring];
    const deg = offset + (i % 8) * 45 + s.p * turn + (s.drift + s.drag) * Math.sign(turn);
    const a = deg * RAD;
    return { x: Math.sin(a) * r, y: -Math.cos(a) * r, z: (1 - ring) * 50, rz: deg, rx: 0, ry: 0, o: 1 };
  },
  orbit(i, _n, s) {
    const ring = Math.floor(i / 8) % 3;
    const [r, tiltX, tiltZ, dir] = [[320, 58, -32, 1], [430, 66, 34, -1], [600, 22, -7, 1]][ring];
    const t = ((i % 8) * 45 + ring * 15 + (s.drift * 2 + s.drag + s.p * 260) * dir) * RAD;
    const x = Math.cos(t) * r;
    const d = Math.sin(t) * r;
    const y = d * Math.sin(tiltX * RAD);
    const z = d * Math.cos(tiltX * RAD);
    const cz = Math.cos(tiltZ * RAD);
    const sz = Math.sin(tiltZ * RAD);
    return { x: x * cz - y * sz, y: x * sz + y * cz, z, rz: tiltZ * 0.3, rx: 0, ry: -Math.cos(t) * 28, o: 1 };
  },
  tunnel(i, n, s) {
    const u = (((i / n + s.p * 1.5 + (s.drift + s.drag * 0.4) / 420) % 1) + 1) % 1;
    const a = i * 105 * RAD;
    const r = 430 + (i % 3) * 80;
    return {
      x: Math.cos(a) * r,
      y: Math.sin(a) * r * 0.72,
      z: -2600 + u * 3100,
      rz: ((i % 5) - 2) * 4,
      rx: Math.sin(a) * 22,
      ry: -Math.cos(a) * 34,
      o: ease(u / 0.14) * (1 - ease((u - 0.9) / 0.1)),
    };
  },
};

function blend(a: Pose, b: Pose, t: number): Pose {
  const turn = ((((b.rz - a.rz) % 360) + 540) % 360) - 180;
  return {
    x: mix(a.x, b.x, t),
    y: mix(a.y, b.y, t),
    z: mix(a.z, b.z, t),
    rx: mix(a.rx, b.rx, t),
    ry: mix(a.ry, b.ry, t),
    rz: a.rz + turn * t,
    o: mix(a.o, b.o, t),
  };
}

/* ───────────── card ───────────── */
type CardValues = Record<"x" | "y" | "scale" | "rotate" | "rotateX" | "rotateY" | "opacity" | "zIndex" | "perspective", MotionValue<number>> & {
  filter: MotionValue<string>;
  intro: MotionValue<number>;
};

function Card({
  index,
  image,
  scale: k,
  register,
  onOpen,
  onHover,
}: {
  index: number;
  image?: OdaiuiGalleryImage;
  scale: number;
  register: (i: number, v: CardValues | null) => void;
  onOpen: (i: number, el: HTMLElement) => void;
  onHover: (i: number | null) => void;
}) {
  const reduced = useReducedMotion();
  const values: CardValues = {
    x: useMotionValue(0),
    y: useMotionValue(0),
    scale: useMotionValue(1),
    rotate: useMotionValue(0),
    rotateX: useMotionValue(0),
    rotateY: useMotionValue(0),
    opacity: useMotionValue(0),
    zIndex: useMotionValue(2000),
    perspective: useMotionValue(700),
    filter: useMotionValue("none"),
    intro: useMotionValue(0),
  };
  const ref = useRef(values);

  useEffect(() => {
    const v = ref.current;
    register(index, v);
    const controls = animate(v.intro, 1, {
      delay: reduced ? 0 : index * 0.026,
      duration: reduced ? 0 : 1.1,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => {
      controls.stop();
      register(index, null);
    };
  }, [index, register, reduced]);

  const v = ref.current;
  const width = 104 * k;
  const height = 140 * k;

  return (
    <motion.button
      type="button"
      aria-label={`Open ${image?.caption ?? image?.alt ?? `image ${index + 1}`}`}
      onClick={(e) => onOpen(index, e.currentTarget)}
      onHoverStart={() => onHover(index)}
      onHoverEnd={() => onHover(null)}
      className="absolute top-1/2 left-1/2 cursor-pointer border-0 bg-transparent p-0 outline-offset-4 will-change-transform focus-visible:outline-2 focus-visible:outline-current"
      style={{
        width,
        height,
        marginLeft: -width / 2,
        marginTop: -height / 2,
        x: v.x,
        y: v.y,
        scale: v.scale,
        rotate: v.rotate,
        rotateX: v.rotateX,
        rotateY: v.rotateY,
        transformPerspective: v.perspective,
        opacity: v.opacity,
        zIndex: v.zIndex,
        filter: v.filter,
      }}
    >
      <motion.span
        className="group relative block size-full overflow-hidden bg-muted shadow-[0_14px_38px_rgb(12_8_40/0.22)]"
        style={{ borderRadius: Math.max(6, 12 * k) }}
        whileHover={{ scale: 1.16 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
      >
        {image && (
          <img
            src={image.src}
            alt=""
            draggable={false}
            className="pointer-events-none size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        )}
        {/* light sweep on hover */}
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        <span className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/25 ring-inset" />
      </motion.span>
    </motion.button>
  );
}

/* ───────────── gallery ───────────── */
export function OdaiuiGallery({
  images,
  headlines = DEFAULT_HEADLINES,
  formations = DEFAULT_FORMATIONS,
  count: requested = 24,
  speed = 1,
  depth = 1,
  scrollLength = "420vh",
  scrollContainer,
  showControls = true,
  className = "",
  titleClassName = "",
}: OdaiuiGalleryProps) {
  const count = Math.min(24, Math.max(1, requested));
  const id = useId();
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(section);
  const { scrollYProgress } = useScroll({
    target: section,
    container: scrollContainer,
    offset: ["start start", "end end"],
  });

  const [size, setSize] = useState({ w: 1200, h: 800 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [origin, setOrigin] = useState({ x: 0, y: 0, width: 100 });

  const k = Math.max(Math.min(size.w / 1400, size.h / 950), Math.min(size.w / 760, size.h / 950));
  const steps = Math.max(1, formations.length - 1);

  const cards = useRef<(CardValues | null)[]>([]);
  const hovered = useRef<number | null>(null);
  const lastBlur = useRef<number[]>([]);
  const spin = useRef({ p: 0, drift: 0, drag: 0, velocity: 0, tx: 0, ty: 0, cx: 0, cy: 0 });
  const pointer = useRef<{ angle: number; x: number; y: number } | null>(null);
  const moved = useRef(0);
  const opener = useRef<HTMLElement | null>(null);

  const register = useCallback((i: number, v: CardValues | null) => {
    cards.current[i] = v;
  }, []);
  const onHover = useCallback((i: number | null) => {
    hovered.current = i;
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (!inView) return;
    const s = spin.current;
    const dt = Math.min(50, delta);

    s.p += (scrollYProgress.get() - s.p) * (reduced ? 1 : 0.08);
    if (!reduced && !paused && open === null && hovered.current === null) s.drift += dt * 0.0024 * speed;
    s.drag += s.velocity;
    s.velocity *= 0.93;
    s.cx += (s.tx - s.cx) * 0.05;
    s.cy += (s.ty - s.cy) * 0.05;

    // Position along the list of formations, with a short hold on each one.
    let m = 0;
    for (let j = 0; j < formations.length - 1; j++) {
      const center = (j + 0.5) / steps;
      const span = 0.56 / steps;
      m += ease((s.p - (center - span / 2)) / span);
    }
    const from = Math.min(formations.length - 1, Math.floor(m));
    const to = Math.min(formations.length - 1, from + 1);
    const t = m - from;
    const yaw = s.cx * 11 * RAD;
    const pitch = -s.cy * 9 * RAD;

    cards.current.forEach((card, i) => {
      if (!card) return;
      let pose = formationMath[formations[from]](i, count, s);
      if (t > 0.001) {
        const next = formationMath[formations[to]](i, count, s);
        pose = blend(pose, next, ease(t * 1.4 - ((i % 8) / 8) * 0.4));
      }

      const intro = card.intro.get();
      let x = pose.x * mix(0.45, 1, intro);
      let y = pose.y * mix(0.45, 1, intro);
      let z = pose.z * depth;
      [x, z] = [x * Math.cos(yaw) + z * Math.sin(yaw), z * Math.cos(yaw) - x * Math.sin(yaw)];
      [y, z] = [y * Math.cos(pitch) - z * Math.sin(pitch), y * Math.sin(pitch) + z * Math.cos(pitch)];

      const isHovered = hovered.current === i;
      const projected = FOCAL / (FOCAL - Math.min(z, 700));
      const opacity = pose.o * clamp(1 + (Math.min(0, z + 60) / 2600) * depth, 0.3, 1) * mix(0.25, 1, intro);

      card.x.set(x * projected * k);
      card.y.set(y * projected * k);
      card.scale.set(projected * mix(0.6, 1, intro));
      card.rotate.set(pose.rz);
      card.rotateX.set(pose.rx);
      card.rotateY.set(pose.ry);
      card.perspective.set(700 * k);
      card.opacity.set(opacity);
      card.zIndex.set(isHovered ? 3000 : Math.round(2000 + z));

      const blur = isHovered
        ? 0
        : Math.round(clamp(Math.max((-z - 120) / 230, (z - 380) / 70) * depth, 0, 6) * 2) / 2;
      if (blur !== lastBlur.current[i]) {
        lastBlur.current[i] = blur;
        card.filter.set(blur ? `blur(${blur}px)` : "none");
      }
    });

    const nearest = Math.round(m);
    if (nearest !== active) setActive(nearest);
  });

  /* drag to spin, pointer to tilt */
  const angleAt = (e: ReactPointerEvent) => {
    const box = stage.current!.getBoundingClientRect();
    return Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2) / RAD;
  };
  const onPointerDown = (e: ReactPointerEvent) => {
    moved.current = 0;
    if ((e.target as HTMLElement).closest("[data-ui]")) return;
    pointer.current = { angle: angleAt(e), x: e.clientX, y: e.clientY };
    spin.current.velocity = 0;
  };
  const onPointerMove = (e: ReactPointerEvent) => {
    const s = spin.current;
    const box = stage.current!.getBoundingClientRect();
    if (e.pointerType === "mouse" && !reduced) {
      s.tx = clamp(((e.clientX - box.left) / box.width) * 2 - 1, -1, 1);
      s.ty = clamp(((e.clientY - box.top) / box.height) * 2 - 1, -1, 1);
    }
    const start = pointer.current;
    if (!start) return;
    const angle = angleAt(e);
    const diff = ((angle - start.angle + 540) % 360) - 180;
    start.angle = angle;
    moved.current = Math.max(moved.current, Math.hypot(e.clientX - start.x, e.clientY - start.y));
    s.drag += diff;
    s.velocity = reduced ? 0 : diff * 0.5;
  };
  const onPointerEnd = () => {
    pointer.current = null;
  };

  const openCard = useCallback((i: number, el: HTMLElement) => {
    if (moved.current > 8) return;
    const box = el.getBoundingClientRect();
    const host = stage.current!.getBoundingClientRect();
    opener.current = el;
    hovered.current = null;
    setOrigin({
      x: box.left + box.width / 2 - (host.left + host.width / 2),
      y: box.top + box.height / 2 - (host.top + host.height / 2),
      width: box.width,
    });
    setOpen(i);
  }, []);

  const goTo = (i: number) => {
    const el = section.current;
    const view = stage.current;
    if (!el || !view) return;
    const host = scrollContainer?.current;
    const current = host ? host.scrollTop : window.scrollY;
    const hostTop = host ? host.getBoundingClientRect().top : 0;
    const top = current + el.getBoundingClientRect().top - hostTop + (i / steps) * (el.offsetHeight - view.offsetHeight);
    (host ?? window).scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  const headline = headlines[active % headlines.length];
  const imageAt = (i: number) => (images.length ? images[i % images.length] : undefined);

  return (
    <section
      ref={section}
      className={`relative bg-background text-foreground ${className}`}
      style={{ height: scrollLength }}
      aria-label="Image gallery"
    >
      <div
        ref={stage}
        className="sticky top-0 h-svh touch-pan-y overflow-hidden bg-inherit select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={onPointerEnd}
      >
        {Array.from({ length: count }, (_, i) => (
          <Card key={i} index={i} image={imageAt(i)} scale={k} register={register} onOpen={openCard} onHover={onHover} />
        ))}

        <div
          aria-live="polite"
          className={`pointer-events-none absolute top-1/2 left-1/2 z-[2000] -translate-x-1/2 -translate-y-1/2 text-center whitespace-nowrap ${titleClassName}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.h2 key={active} exit={{ opacity: 0 }}>
              {[headline.top, headline.accent].map((line, j) => (
                <motion.span
                  key={j}
                  className={
                    j === 0
                      ? "block leading-tight font-medium tracking-tighter"
                      : "block px-2 font-serif leading-none font-normal tracking-tight italic"
                  }
                  style={{ fontSize: j === 0 ? Math.max(26, 54 * k) : Math.max(48, 102 * k) }}
                  initial={{ opacity: 0, y: "0.4em", filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: j * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              ))}
            </motion.h2>
          </AnimatePresence>
        </div>

        {/* edge fades */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[3500] h-[13%] bg-inherit [mask-image:linear-gradient(black,transparent)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3500] h-[13%] bg-inherit [mask-image:linear-gradient(transparent,black)]" />

        {showControls && (
          <div
            data-ui
            role="group"
            aria-label="Gallery layout"
            className="absolute bottom-4 left-1/2 z-[4000] flex -translate-x-1/2 gap-1 rounded-full border border-border bg-background/80 p-1 backdrop-blur-md"
          >
            {formations.map((name, i) => (
              <button
                key={name}
                type="button"
                aria-pressed={active === i}
                onClick={() => goTo(i)}
                className="relative cursor-pointer rounded-full px-3.5 py-2 text-[13px] font-medium"
              >
                {active === i && (
                  <motion.span
                    layoutId={`${id}-pill`}
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className={`relative ${active === i ? "text-background" : ""}`}>{LABELS[name]}</span>
              </button>
            ))}
            <button
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
              className="cursor-pointer rounded-full px-3.5 py-2 text-[13px] font-medium"
            >
              {paused ? "Play" : "Pause"}
            </button>
          </div>
        )}

        <AnimatePresence onExitComplete={() => opener.current?.focus({ preventScroll: true })}>
          {open !== null && images.length > 0 && (
            <Lightbox
              images={images}
              start={open % images.length}
              origin={origin}
              stageSize={size}
              onClose={() => setOpen(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ───────────── lightbox ───────────── */
function Lightbox({
  images,
  start,
  origin,
  stageSize,
  onClose,
}: {
  images: OdaiuiGalleryImage[];
  start: number;
  origin: { x: number; y: number; width: number };
  stageSize: { w: number; h: number };
  onClose: () => void;
}) {
  const [index, setIndex] = useState(start);
  const dialog = useRef<HTMLDivElement>(null);
  const image = images[index];
  const width = Math.min(stageSize.w * 0.86, 440, stageSize.h * 0.66 * 0.75);
  const step = (d: number) => setIndex((i) => (i + d + images.length) % images.length);

  useEffect(() => {
    dialog.current?.querySelector<HTMLButtonElement>("[data-close]")?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      ref={dialog}
      data-ui
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      className="absolute inset-0 z-[5000] flex flex-col items-center justify-center gap-4"
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
        if (e.key === "Tab") {
          e.preventDefault();
          const buttons = Array.from(dialog.current!.querySelectorAll<HTMLButtonElement>("button"));
          const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
          buttons[(at + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
        }
      }}
    >
      <motion.div
        className="absolute inset-0 bg-background/80 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl"
        style={{ width }}
        initial={{ x: origin.x, y: origin.y, scale: origin.width / width }}
        animate={{ x: 0, y: 0, scale: 1 }}
        exit={{ x: origin.x, y: origin.y, scale: origin.width / width, opacity: 0 }}
        transition={{ type: "spring", stiffness: 240, damping: 28 }}
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={index}
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 size-full object-cover"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="relative flex flex-col items-center gap-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ delay: 0.12 }}
      >
        <p className="text-sm">{image.caption ?? image.alt}</p>
        <div className="flex gap-2">
          {(["Previous", "Close", "Next"] as const).map((label) => (
            <motion.button
              key={label}
              type="button"
              data-close={label === "Close" ? true : undefined}
              whileTap={{ scale: 0.94 }}
              onClick={() => (label === "Close" ? onClose() : step(label === "Next" ? 1 : -1))}
              className="cursor-pointer rounded-full border border-border bg-background px-4 py-2 text-[13px] font-medium"
            >
              {label}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default OdaiuiGallery;
