"use client";

/**
 * InvoicePrinter — just the printer component (React + Tailwind CSS v4 + motion)
 *
 * npm i motion qrcode-generator
 *
 * - FEED button (right)  -> prints an invoice (or feeds more paper if one is out)
 * - POWER button (left)   -> tears the paper off
 * - Pull / tap / Enter on the paper also tears it
 * - Optional ref: ref.current.print() / ref.current.tear()
 *
 * No custom CSS needed: everything is Tailwind v4 utilities + arbitrary values.
 */

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { animate, motion, useMotionValue } from "motion/react";
import qrcode from "qrcode-generator";

/* ───────────────────────── helpers ───────────────────────── */

type Bez = [number, number, number, number];
const EASE_OUT_CUBIC: Bez = [0.33, 1, 0.68, 1];

/** Drive a 0→1 progress with motion's animate(), call fn(progress) every frame. */
const run = (duration: number, ease: Bez | "linear", fn: (p: number) => void) =>
  new Promise<void>((res) => {
    animate(0, 1, {
      duration,
      ease,
      onUpdate: fn,
      onComplete: () => {
        fn(1);
        res();
      },
    });
  });

/** Piece-wise linear keyframes (like WAAPI offsets). */
const keys = (p: number, t: number[], v: number[]) => {
  for (let i = 1; i < t.length; i++)
    if (p <= t[i]) return v[i - 1] + ((v[i] - v[i - 1]) * (p - t[i - 1])) / (t[i] - t[i - 1]);
  return v[v.length - 1];
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const fmt = (n: number) => n.toFixed(2);
const num = (el: Element | null) => parseFloat((el?.textContent ?? "").replace(/[^\d.]/g, "")) || 0;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

const ZIG_PAPER =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6'><path d='M0 0L5 6L10 0Z' fill='%23ebebdd'/></svg>\")";
const TEETH =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='5'><path d='M0 0L5 5L10 0Z' fill='%232c3332'/></svg>\")";

function drawQR(total: number, ticket: number, upiId: string, merchantName: string, currency: string) {
  const s = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(merchantName)}&am=${fmt(total)}&cu=${encodeURIComponent(currency)}&tn=INV${ticket}`;
  const q = qrcode(0, "M");
  q.addData(s);
  q.make();
  const n = q.getModuleCount();
  let d = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
  return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><path d="${d}" fill="#1b1d1a"/></svg>`;
}

/* ───────────────────────── styles ───────────────────────── */

const ring =
  "grid size-11 place-items-center rounded-full border-2 border-[#3fae6c] text-[#4ade80] outline-none " +
  "bg-[radial-gradient(circle_at_40%_30%,#232a29,#141918)] " +
  "shadow-[0_3px_0_#070909,0_0_14px_rgba(74,222,128,.35),inset_0_0_8px_rgba(74,222,128,.2)] " +
  "[transition:transform_.08s,box-shadow_.08s] [&_svg]:size-5 " +
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#8f6bff]";
const ringPress = "active:translate-y-[3px] active:shadow-[0_0_0_#070909] data-[down]:translate-y-[3px] data-[down]:shadow-[0_0_0_#070909]";


const editable =
  "rounded-[2px] border-b border-dotted border-transparent outline-none transition hover:border-[#8a8c82] focus:border-[#5b21ff] focus:bg-[rgba(91,33,255,.14)]";

const dash = "my-[7px] border-t border-dashed border-[#77796f]";
const rule = "my-[7px] h-[5px] border-y border-[#1b1d1a]";
const ln = "flex justify-between gap-2";
const sm = "text-center text-[10px]/[14px] text-[#55574f]";

/* ───────────────────────── scrap (paper bits on tear) ───────────────────────── */

type ScrapData = {
  id: number; w: number; h: number; left: number;
  x1: number; y1: number; r1: number; x2: number; y2: number; r2: number; dur: number;
};

function Scrap({ s, done }: { s: ScrapData; done: (id: number) => void }) {
  const x = useMotionValue(0), y = useMotionValue(0), r = useMotionValue(0), o = useMotionValue(1);
  useEffect(() => {
    const T = [0, 0.4, 1];
    run(s.dur / 1000, [0.42, 0, 1, 1], (p) => {
      x.set(keys(p, T, [0, s.x1, s.x2]));
      y.set(keys(p, T, [0, s.y1, s.y2]));
      r.set(keys(p, T, [0, s.r1, s.r2]));
      o.set(keys(p, T, [1, 1, 0]));
    }).then(() => done(s.id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <motion.div
      className="pointer-events-none absolute top-0 bg-[#ebebdd]"
      style={{ width: s.w, height: s.h, left: `calc(50% + ${s.left}px)`, x, y, rotate: r, opacity: o }}
    />
  );
}

/* ───────────────────────── component ───────────────────────── */

export type InvoiceItem = {
  name: string;
  quantity: number | string;
  rate: number | string;
};

export type InvoicePrinterProps = {
  merchantName?: string;
  merchantAddress?: string;
  merchantMeta?: string;
  customerName?: string;
  customerPhone?: string;
  currency?: string;
  upiId?: string;
  items?: InvoiceItem[];
};

export type InvoicePrinterHandle = { print: () => void; tear: () => void };

const DEFAULT_ITEMS: InvoiceItem[] = [
  { name: "Product One", quantity: 1, rate: "499.00" },
  { name: "Product Two", quantity: 2, rate: "150.00" },
  { name: "Service Fee", quantity: 1, rate: "50.00" },
];

const InvoicePrinter = forwardRef<InvoicePrinterHandle, InvoicePrinterProps>(function InvoicePrinter(
  {
    merchantName = "STUDIO LUMEN",
    merchantAddress = "12 Sample Street, Your City",
    merchantMeta = "TAX ID 21ABCDE1234F1Z5 · 555-019-2834",
    customerName = "Alex Morgan",
    customerPhone = "+1 (555) 014-8920",
    currency = "USD",
    upiId = "studio@upi",
    items = DEFAULT_ITEMS,
  },
  ref,
) {
  const paperRef = useRef<HTMLDivElement>(null);
  const trayRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // paper motion values (x / y / rotate / opacity)
  const px = useMotionValue(0), py = useMotionValue(0), pr = useMotionValue(0), po = useMotionValue(1);
  // printer buzz
  const bx = useMotionValue(0), by = useMotionValue(0);

  const S = useRef({
    busy: false, has: false, out: 0, Ht: 0, tail: 56, W: 280, ticket: 318,
    rx: 0, rr: 0, drag: false, sx: 0, sy: 0, reduce: false, scrapId: 0,
  }).current;

  const [canTear, setCanTear] = useState(false);
  const [printing, setPrinting] = useState(false);
  const [stub, setStub] = useState(true);
  const [free, setFree] = useState(false);
  const [down, setDown] = useState<string | null>(null);
  const [scraps, setScraps] = useState<ScrapData[]>([]);

  const paper = () => paperRef.current!;
  const f = (n: string) => paper().querySelector<HTMLElement>(`[data-f="${n}"]`)!;

  const ui = () => {
    setCanTear(S.has && !S.busy);
  };
  const press = (k: string) => {
    setDown(k);
    setTimeout(() => setDown(null), 130);
  };

  function setOut(v: number, x = 0, r = 0) {
    S.out = v; S.rx = x; S.rr = r;
    paper().style.transformOrigin = `50% ${S.Ht - v}px`;
    px.set(x); py.set(v); pr.set(r);
  }

  function tween(to: number, dur: number, jit = false) {
    const from = S.out;
    if (S.reduce || dur <= 0) { setOut(to); return Promise.resolve(); }
    return run(dur / 1000, "linear", (t) => {
      const e = 1 - Math.pow(1 - t, 3), w = jit ? Math.sin(t * Math.PI) : 0, n = performance.now();
      if (t >= 1) return setOut(to);
      setOut(from + (to - from) * e, w * 0.7 * Math.sin(n / 21), w * 0.14 * Math.sin(n / 37));
    });
  }

  function recalc() {
    let sub = 0;
    paper().querySelectorAll("[data-item]").forEach((it) => {
      const a = num(it.querySelector("[data-q]")) * num(it.querySelector("[data-r]"));
      it.querySelector("[data-a]")!.textContent = fmt(a);
      sub += a;
    });
    const g = sub * 0.09, t = sub + 2 * g;
    f("sub").textContent = fmt(sub);
    f("cg").textContent = fmt(g);
    f("sg").textContent = fmt(g);
    f("tot").textContent = `${currency} ${fmt(t)}`;
    f("qr").innerHTML = drawQR(t, S.ticket, upiId, merchantName, currency);
  }

  function fit() {
    const fe = fitRef.current, s = stageRef.current;
    if (!fe || !s) return;
    s.style.transform = ""; fe.style.height = "";
    const nat = s.offsetHeight;
    const k = Math.min(1, fe.clientWidth / 480);
    s.style.transform = `scale(${k})`;
    fe.style.height = nat * k + "px";
  }

  function measure() {
    recalc();
    S.Ht = paper().offsetHeight;
    trayRef.current!.style.height = S.Ht - S.tail + 30 + "px";
    setOut(S.has ? S.out : 0);
    fit();
  }

  async function printIt() {
    if (S.busy) return;
    if (S.has) await tear();
    S.busy = true; ui();
    setStub(false);
    paper().style.clipPath = "none"; po.set(1);
    f("no").textContent = "#INV-" + String(++S.ticket).padStart(4, "0");
    f("date").textContent = new Date()
      .toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
      .replace(",", "");
    recalc();
    S.Ht = paper().offsetHeight;
    setOut(8);
    paper().style.visibility = "visible";
    S.has = true;
    setPrinting(true);
    const target = S.Ht - S.tail + 14;
    while (S.out < target) {
      await tween(Math.min(target, S.out + 17), S.reduce ? 0 : 80, true);
      await wait(S.reduce ? 0 : 12 + Math.random() * 18);
    }
    setPrinting(false);
    await tween(S.out + 4, 120);
    await tween(S.out - 4, 200);
    S.busy = false; ui();
  }

  async function tear() {
    if (!S.has || S.busy) return;
    S.busy = true; ui();
    const o = S.out, el = paper(), d = (ms: number) => (S.reduce ? 0.001 : ms / 1000);
    el.style.transformOrigin = `50% ${S.Ht - o}px`;
    const A = (a: number[], b: number[], ms: number, ease: Bez) => {
      px.set(a[0]); py.set(o + a[1]); pr.set(a[2]);
      return Promise.all([
        animate(px, b[0], { duration: d(ms), ease }),
        animate(py, o + b[1], { duration: d(ms), ease }),
        animate(pr, b[2], { duration: d(ms), ease }),
      ]);
    };
    await A([0, 0, 0], [2, 6, -4.5], 140, [0.2, 0.8, 0.3, 1]);
    await A([2, 6, -4.5], [-1, 3, 3.5], 110, [0.42, 0, 0.58, 1]);
    await A([-1, 3, 3.5], [6, 16, -9], 110, [0.42, 0, 1, 1]);

    // jagged tear edge
    const c = S.Ht - o;
    let p = "";
    for (let i = 0; i <= 28; i++) p += (i ? "," : "") + i * 10 + "px " + (c + (i % 2 ? 6 : 0)) + "px";
    el.style.clipPath = `polygon(${p},${S.W}px ${S.Ht + 7}px,0 ${S.Ht + 7}px)`;
    setFree(true); setStub(true);

    if (!S.reduce) {
      animate(by, [0, -2, 0], { duration: 0.18, ease: "linear" });
      setScraps(
        Array.from({ length: 9 }, () => ({
          id: ++S.scrapId,
          w: 3 + Math.random() * 5,
          h: 2 + Math.random() * 3,
          left: (Math.random() - 0.5) * 240,
          x1: (Math.random() - 0.5) * 70, y1: 18 + Math.random() * 30, r1: Math.random() * 200,
          x2: (Math.random() - 0.5) * 90, y2: 80 + Math.random() * 80, r2: Math.random() * 360,
          dur: 650 + Math.random() * 300,
        }))
      );
    }

    const T = [0, 0.3, 0.65, 1];
    await run(S.reduce ? 0.001 : 1.2, [0.4, 0, 0.85, 0.75], (q) => {
      px.set(keys(q, T, [6, 20, -10, 36]));
      py.set(o + keys(q, T, [16, 120, 380, 720]));
      pr.set(keys(q, T, [-9, 6, -11, 17]));
      po.set(keys(q, T, [1, 1, 1, 0]));
    });

    el.style.visibility = "hidden"; el.style.clipPath = "none";
    po.set(1);
    setFree(false);
    setOut(0);
    S.has = false; S.busy = false; ui();
  }

  async function feed() {
    press("feed");
    if (S.busy) return;
    if (!S.has) return printIt();
    S.busy = true; ui(); setPrinting(true);
    await tween(Math.min(S.out + 26, S.Ht), 260, true);
    setPrinting(false); S.busy = false; ui();
  }

  /* power button = tear off */
  function power() {
    if (!(S.has && !S.busy)) return;
    press("power");
    tear();
  }

  useImperativeHandle(ref, () => ({ print: () => void printIt(), tear: () => void tear() }));

  /* mount */
  useEffect(() => {
    S.reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    measure();
    const onResize = () => fit();
    addEventListener("resize", onResize);
    document.fonts?.ready.then(measure);
    return () => removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* printer buzz while printing */
  useEffect(() => {
    if (!printing) return;
    const o = { duration: 0.08, ease: "linear" as const, repeat: Infinity };
    const a = animate(bx, [0, 0.5, -0.4, 0], { ...o, times: [0, 0.33, 0.66, 1] });
    const b = animate(by, [0, 0.3, 0, 0], { ...o, times: [0, 0.33, 0.66, 1] });
    return () => { a.stop(); b.stop(); bx.set(0); by.set(0); };
  }, [printing, bx, by]);

  /* drag / pull the paper */
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (S.busy || (e.target as HTMLElement).closest("[contenteditable]")) return;
    S.drag = true; S.sx = e.clientX; S.sy = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!S.drag) return;
    const dx = e.clientX - S.sx, dy = e.clientY - S.sy;
    if (Math.abs(dx) > 44 || Math.abs(dy) > 44) { S.drag = false; tear(); return; }
    setOut(S.out, clamp(dx * 0.12, -5, 5), clamp(dx * 0.1, -6, 6));
    py.set(S.out + clamp(dy * 0.3, 0, 12));
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!S.drag) return;
    S.drag = false;
    const m = Math.abs(e.clientX - S.sx) + Math.abs(e.clientY - S.sy);
    if (m < 6) tear();
    else {
      const o = { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] as Bez };
      S.rx = 0; S.rr = 0;
      animate(px, 0, o); animate(py, S.out, o); animate(pr, 0, o);
    }
  };

  /* ───────────────────────── render ───────────────────────── */

  return (
    <div ref={fitRef} className="flex w-full min-w-0 max-w-full justify-center">
      <div ref={stageRef} className="flex w-[480px] origin-top flex-col items-center">
        <motion.div
          data-printing={printing || undefined}
          style={{ x: bx, y: by }}
          className="group relative z-[3] w-[460px] rounded-t-[30px] rounded-b-[14px] border border-[#3b4443] bg-[linear-gradient(90deg,#141919,#252c2b_15%,#222927_50%,#252c2b_85%,#141919)] shadow-[inset_0_1px_0_rgba(255,255,255,.14),0_30px_50px_-20px_rgba(0,0,0,.8)]"
        >
          {/* window */}
          <div
            className="relative mx-3.5 mt-3 h-[74px] overflow-hidden rounded-t-[20px] rounded-b-[10px] border border-[#394241] shadow-[inset_0_2px_10px_rgba(0,0,0,.7)]"
            style={{
              backgroundColor: "#121615",
              backgroundImage:
                "linear-gradient(180deg,rgba(255,255,255,.13),rgba(255,255,255,.03) 45%,rgba(0,0,0,.3))",
            }}
          >
            <div className="absolute -bottom-[110px] left-1/2 -ml-[115px] size-[230px] rounded-full bg-[radial-gradient(circle,#1d2221_0_20%,#c9c9bb_21%,#9fa094_100%)] opacity-[.42]" />
            {["30%", "50%", "70%"].map((l) => (
              <i key={l} style={{ left: l }} className="absolute top-2.5 h-[30px] w-0.5 rounded-[2px] bg-white/20" />
            ))}
            <div className="absolute inset-x-[10%] top-[5px] h-3.5 rounded-lg bg-[linear-gradient(rgba(255,255,255,.18),rgba(255,255,255,.02))]" />
          </div>

          {/* brand row */}
          <div className="flex items-center justify-between px-[30px] pt-5 pb-[22px]">
            <div>
              <div
                className="text-[40px] leading-none font-extrabold tracking-[-1.5px] text-[#d7ea3b] [text-shadow:0_1px_0_#6d7a10]"
                style={{ fontFamily: '"Trebuchet MS","Segoe UI",system-ui,sans-serif' }}
              >
                odiaui
              </div>
              <div className="mt-1.5 text-base text-[#d3d9d8]">Mobile Printer</div>
            </div>

            <div className="flex items-center gap-4 rounded-[30px] border border-[#3a4241] bg-[linear-gradient(#171c1b,#0f1312)] px-[18px] py-3 shadow-[inset_0_2px_8px_#000,0_1px_0_rgba(255,255,255,.07)]">
              <button
                type="button"
                aria-label="Feed paper"
                data-down={down === "feed" || undefined}
                onClick={feed}
                className={ring + " cursor-pointer " + ringPress}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="12" r="5" />
                  <circle cx="9" cy="12" r="1.6" />
                  <path d="M14 12h7M14 7h6" />
                </svg>
              </button>

              <div className="flex items-center gap-2">
                <span className="size-[9px] rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]" />
                <div className="relative flex gap-[3px] rounded-[5px] border-2 border-[#6a7573] p-[3px]">
                  {[0, 1, 2].map((i) => (
                    <b key={i} className="h-3 w-[9px] rounded-[2px] bg-[#e8eceb] shadow-[0_0_6px_rgba(255,255,255,.4)]" />
                  ))}
                  <span className="absolute top-[5px] -right-1.5 h-[7px] w-[3px] rounded-r-[2px] bg-[#6a7573]" />
                </div>
                <span
                  className={
                    "size-[9px] rounded-full transition-all duration-[250ms] " +
                    (printing ? "bg-[#ffb02e] shadow-[0_0_8px_#ffb02e]" : "bg-[#3a4342]")
                  }
                />
              </div>

              {/* TEAR OFF */}
              <button
                type="button"
                aria-label="Tear off paper"
                title="Tear off"
                aria-disabled={!canTear}
                data-down={down === "power" || undefined}
                onClick={power}
                className={ring + " " + (canTear ? "cursor-pointer " + ringPress : "cursor-default")}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 3h12v17l-3-2-3 2-3-2-3 2z" />
                  <path d="M9 8h6M9 12h4" />
                </svg>
              </button>
            </div>
          </div>

          {/* deck + slot */}
          <div className="relative h-6 rounded-b-[14px] border-t border-[#0b0e0e] bg-[linear-gradient(#272e2d,#3b4342)]">
            <div className="absolute inset-x-[90px] bottom-1 h-1.5 rounded-[3px] bg-[#030404] shadow-[inset_0_1px_2px_#000,0_1px_0_rgba(255,255,255,.1)]" />
            <div className="absolute inset-x-[90px] bottom-[3px] z-[2] h-[3px] bg-[#ffd58a] opacity-0 blur-[3px] transition-opacity duration-200 group-data-printing:opacity-90" />
            <div
              className="absolute inset-x-[90px] -bottom-[5px] z-[4] h-[5px] bg-repeat-x"
              style={{ backgroundImage: TEETH }}
            />
          </div>
        </motion.div>

        {/* tray + paper */}
        <div
          ref={trayRef}
          className={"relative -mt-px w-[320px] " + (free ? "z-[6] overflow-visible" : "z-[1] overflow-hidden")}
        >
          {stub && (
            <div className="absolute top-0 left-1/2 -ml-[140px] h-2 w-[280px] bg-[#ebebdd]">
              <div className="absolute inset-x-0 -bottom-1.5 h-1.5 bg-repeat-x" style={{ backgroundImage: ZIG_PAPER }} />
            </div>
          )}

          <motion.div
            ref={paperRef}
            tabIndex={0}
            role="button"
            aria-label="Receipt. Tap, pull or press Enter to tear off"
            style={{
              x: px, y: py, rotate: pr, opacity: po,
              backgroundColor: "#ebebdd",
              backgroundImage: "repeating-linear-gradient(90deg,rgba(0,0,0,.02) 0 1px,transparent 1px 3px)",
              fontFamily: 'ui-monospace,"SF Mono",Menlo,Consolas,monospace',
            }}
            onInput={recalc}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tear(); }
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (S.drag = false)}
            className="invisible absolute bottom-full left-1/2 -ml-[140px] w-[280px] cursor-grab px-5 pt-14 pb-4 text-[11.5px]/[17px] text-[#1b1d1a] shadow-[0_0_24px_rgba(0,0,0,.4)] outline-none will-change-transform active:cursor-grabbing focus-visible:shadow-[0_0_0_2px_#8f6bff]"
          >
            <div className="text-center text-base/6 tracking-[1px]"><b>{merchantName}</b></div>
            <div className={sm}>{merchantAddress}</div>
            <div className={sm}>{merchantMeta}</div>
            <div className={rule} />
            <div className="text-center"><b>TAX INVOICE</b></div>
            <div className={dash} />
            <div className={ln}><span>Invoice</span><span data-f="no" /></div>
            <div className={ln}><span>Date</span><span data-f="date" /></div>
            <div className={ln}><span>Cashier</span><span>Counter 01</span></div>
            <div className={dash} />
            <div className={ln}><span>Bill to</span><span contentEditable suppressContentEditableWarning spellCheck={false} className={editable}>{customerName}</span></div>
            <div className={ln}><span>Phone</span><span contentEditable suppressContentEditableWarning spellCheck={false} className={editable}>{customerPhone}</span></div>
            <div className={dash} />
            <div className="flex justify-between text-[10px] font-bold tracking-[.5px]"><span>ITEM</span><span>AMOUNT</span></div>

            {items.map((item) => (
              <div key={item.name} data-item className="mb-1">
                <div contentEditable suppressContentEditableWarning spellCheck={false} className={editable}>{item.name}</div>
                <div className={ln}>
                  <span>
                    <span data-q contentEditable suppressContentEditableWarning className={editable}>{String(item.quantity)}</span>
                    {" × "}
                    <span data-r contentEditable suppressContentEditableWarning className={editable}>{String(item.rate)}</span>
                  </span>
                  <span data-a />
                </div>
              </div>
            ))}

            <div className={dash} />
            <div className={ln}><span>Subtotal</span><span data-f="sub" /></div>
            <div className={ln}><span>CGST 9%</span><span data-f="cg" /></div>
            <div className={ln}><span>SGST 9%</span><span data-f="sg" /></div>
            <div className={rule} />
            <div className={ln + " text-[15px]/6 font-extrabold"}><span>TOTAL</span><span data-f="tot" /></div>
            <div className={rule} />
            <div className={sm}>Paid via UPI · Ref 4829 1103</div>
            <div data-f="qr" className="mt-2 mb-0.5 flex justify-center [&_svg]:size-[90px]" />
            <div className={sm}>Scan to pay or verify this invoice</div>
            <div
              className="mx-1 mt-2 mb-0.5 h-[22px]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg,#1b1d1a 0 1px,transparent 1px 3px,#1b1d1a 3px 5px,transparent 5px 6px,#1b1d1a 6px 7px,transparent 7px 10px)",
              }}
            />
            <div className={sm}>Thank you · Visit again</div>

            {/* zig-zag torn edge */}
            <div className="absolute inset-x-0 -bottom-1.5 h-1.5 bg-repeat-x" style={{ backgroundImage: ZIG_PAPER }} />
          </motion.div>

          {scraps.map((s) => (
            <Scrap key={s.id} s={s} done={(id) => setScraps((a) => a.filter((x) => x.id !== id))} />
          ))}
        </div>
      </div>
    </div>
  );
});

export { InvoicePrinter };
export default InvoicePrinter;
