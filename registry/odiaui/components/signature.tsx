"use client"

import * as React from "react"
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react"
import { parse } from "opentype.js"

import { cn } from "@/lib/utils"

export interface PenStroke {
  d: string
  /** Relative pen speed, 1 is normal */
  speed?: number
  /** Pen lift before this stroke, in path units */
  pause?: number
  width?: number
}

export interface SignatureArt {
  label: string
  viewBox: [number, number, number, number]
  /** Filled letter shapes */
  outline: string
  /** Pen route in writing order. It only reveals the outline. */
  strokes: PenStroke[]
  strokeTransform?: string
  strokeWidth: number
}

/** Hand traced "odiaui", set in The Suavity by Jefri Design. */
export const odiauiSignature: SignatureArt = {
  label: "odiaui",
  viewBox: [-52, -1720, 3178, 2176],
  outline: "M116 -64C153 -64 192 -85 233 -128C259 -185 280 -213 297 -213C437 -264 515 -308 532 -346C532 -371 518 -384 489 -384C378 -323 314 -293 297 -293V-362C286 -480 243 -538 169 -538H143C72 -538 25 -489 4 -389C4 -373 6 -350 9 -320C-5 -275 -12 -241 -12 -218C-12 -115 23 -64 95 -64ZM217 -272H201C156 -272 120 -286 95 -314L100 -341C143 -387 164 -414 164 -421C164 -441 148 -451 116 -453V-458L143 -464H180C212 -442 228 -402 228 -346C228 -333 224 -308 217 -272ZM116 -138H84C74 -138 65 -154 57 -186L63 -240H68C96 -225 111 -216 111 -213C160 -205 185 -198 185 -192C165 -156 142 -138 116 -138ZM807 416C843 388 861 363 861 341V325C861 311 847 304 818 304C818 211 863 -30 951 -421C1239 -1063 1383 -1452 1383 -1589C1383 -1635 1364 -1665 1325 -1680C1302 -1680 1281 -1669 1261 -1648C1160 -1479 1039 -1101 898 -512V-506C839 -535 793 -549 759 -549H711C677 -549 632 -530 578 -490C468 -382 413 -269 413 -149C421 -60 450 -16 498 -16H525C598 -16 703 -105 839 -282H845V-277C777 25 743 237 743 357C743 385 754 405 775 416ZM1074 -880H1069V-885C1158 -1219 1236 -1452 1303 -1584H1309C1309 -1497 1231 -1262 1074 -880ZM1069 -864H1063V-874H1069ZM509 -85C495 -85 488 -117 488 -181C542 -380 626 -480 738 -480C780 -480 823 -466 866 -437C697 -202 578 -85 509 -85ZM1129 -458C1147 -458 1174 -482 1209 -528C1209 -554 1202 -570 1188 -576H1161C1121 -542 1097 -515 1092 -496C1098 -471 1111 -458 1129 -458ZM1124 54C1156 54 1206 32 1273 -10C1476 -202 1577 -320 1577 -362C1571 -375 1560 -384 1545 -389L1524 -384C1324 -142 1191 -21 1124 -21C1111 -21 1102 -48 1097 -101C1101 -101 1103 -105 1103 -112C1103 -169 1120 -256 1156 -373C1151 -388 1142 -398 1129 -405H1119L1092 -400C1049 -284 1028 -184 1028 -101V-69C1028 1 1060 42 1124 54ZM1774 32C1787 32 1810 25 1843 11C1974 -124 2063 -248 2110 -362C2110 -384 2097 -394 2072 -394C2050 -394 2021 -357 1987 -282C1926 -181 1859 -101 1784 -42H1779C1779 -50 1777 -58 1774 -64C1774 -118 1800 -235 1854 -416V-426C1845 -441 1838 -448 1832 -448H1806C1662 -298 1582 -224 1566 -224V-272C1597 -428 1647 -506 1715 -506C1729 -506 1754 -494 1790 -469C1811 -469 1825 -480 1832 -501C1832 -538 1793 -565 1715 -581C1700 -581 1675 -574 1640 -560C1541 -473 1491 -374 1491 -261C1491 -183 1516 -144 1566 -144L1603 -154C1671 -206 1714 -245 1731 -272H1736V-266C1715 -187 1704 -114 1704 -48C1712 6 1735 32 1774 32ZM2389 27C2415 27 2440 16 2463 -5C2534 -107 2591 -217 2634 -336C2634 -361 2621 -373 2597 -373L2586 -368C2506 -192 2446 -85 2405 -48H2399C2392 -73 2387 -116 2383 -176C2387 -282 2392 -389 2399 -496C2392 -518 2383 -530 2373 -533H2357C2343 -533 2329 -498 2314 -426C2227 -202 2158 -90 2106 -90C2086 -90 2074 -119 2069 -176C2069 -196 2079 -266 2101 -384C2092 -398 2085 -405 2079 -405H2063C2036 -394 2018 -323 2010 -192V-154C2010 -79 2038 -34 2095 -21H2117C2177 -21 2245 -105 2319 -272H2325V-138C2332 -28 2353 27 2389 27ZM2638 -458C2656 -458 2683 -482 2718 -528C2718 -554 2711 -570 2697 -576H2670C2630 -542 2606 -515 2601 -496C2607 -471 2620 -458 2638 -458ZM2633 54C2665 54 2715 32 2782 -10C2985 -202 3086 -320 3086 -362C3080 -375 3069 -384 3054 -389L3033 -384C2833 -142 2700 -21 2633 -21C2620 -21 2611 -48 2606 -101C2610 -101 2612 -105 2612 -112C2612 -169 2629 -256 2665 -373C2660 -388 2651 -398 2638 -405H2628L2601 -400C2558 -284 2537 -184 2537 -101V-69C2537 1 2569 42 2633 54Z",
  strokeTransform: "translate(-52 -1720) scale(1.98625)",
  strokeWidth: 64,
  strokes: [
    { d: "M125 612C117 614 88 611 75 622C62 633 56 659 50 680C44 701 40 729 40 750C40 771 43 794 50 805C57 816 68 816 80 815C92 814 109 809 120 798C131 787 141 768 148 750C155 732 160 710 160 690C160 670 156 645 148 632C140 619 122 608 112 610C102 612 90 639 85 645", width: 52 },
    { d: "M85 645C83 652 76 677 72 690C68 703 57 713 58 722C59 731 68 738 80 743C92 748 113 752 130 752C147 752 162 747 180 740C198 733 220 724 240 712C260 700 290 675 300 668", width: 60 },
    { d: "M478 632C469 628 440 612 425 608C410 604 399 603 385 606C371 609 354 618 340 628C326 638 312 652 300 668C288 684 276 705 268 725C260 745 254 772 253 790C252 808 258 826 264 835C270 844 277 845 290 842C303 839 322 833 340 818C358 803 382 775 400 752C418 729 435 703 450 682C465 661 482 637 488 628" },
    { d: "M488 628C493 610 506 568 520 520C534 472 552 402 570 340C588 278 613 199 630 150C647 101 661 67 672 48C683 29 689 36 695 38C701 40 706 46 706 60C706 74 706 88 698 120C690 152 673 200 655 250C637 300 611 368 590 420C569 472 547 522 530 560C513 598 499 617 488 650C477 683 470 722 462 760C454 798 447 842 440 880C433 918 426 962 422 990C418 1018 416 1035 418 1045C420 1055 432 1049 435 1050", speed: 1.5 },
    { d: "M592 670C589 679 579 703 574 725C569 747 563 778 561 800C559 822 560 842 564 855C568 868 576 873 585 875C594 877 606 874 620 866C634 858 652 845 670 828C688 811 710 787 730 765C750 743 773 714 790 695C807 676 823 658 830 650" },
    { d: "M930 622C924 617 908 595 895 592C882 589 862 593 850 602C838 611 828 628 820 645C812 662 804 687 800 705C796 723 793 743 795 755C797 767 803 774 812 775C821 776 835 768 850 758C865 748 884 729 900 712C916 695 938 664 945 655" },
    { d: "M945 655C942 666 932 696 925 720C918 744 909 779 905 800C901 821 900 834 902 845C904 856 909 864 915 866C921 868 928 866 940 858C952 850 973 835 990 815C1007 795 1026 764 1040 740C1054 716 1067 683 1072 672" },
    { d: "M1072 672C1069 682 1059 710 1056 730C1053 750 1051 773 1052 790C1053 807 1058 823 1064 832C1070 841 1078 845 1088 842C1098 839 1112 833 1125 815C1138 797 1152 762 1165 735C1178 708 1191 677 1200 655C1209 633 1215 613 1218 605" },
    { d: "M1218 605C1217 618 1214 653 1213 680C1212 707 1210 738 1210 765C1210 792 1211 824 1215 840C1219 856 1224 863 1232 864C1240 865 1251 858 1262 845C1273 832 1286 812 1300 785C1314 758 1338 698 1345 680" },
    { d: "M1355 670C1352 680 1340 708 1335 730C1330 752 1325 779 1323 800C1321 821 1321 842 1325 855C1329 868 1335 873 1345 875C1355 877 1369 874 1385 865C1401 856 1420 838 1440 818C1460 798 1483 772 1505 748C1527 724 1561 686 1572 674" },
    { d: "M625 578C622 582 614 596 608 604C602 612 593 624 590 628", pause: 260 },
    { d: "M1385 578C1382 582 1374 596 1368 604C1362 612 1353 624 1350 628", pause: 120 },
  ],
}

const EASE: [number, number, number, number] = [0.4, 0.1, 0.3, 1]
const FONT_SIZE = 1000

// Length of a path, used to keep the pen speed even.
function measure(d: string) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path")
  path.setAttribute("d", d)
  return path.getTotalLength()
}

// Any text in any TTF, OTF or WOFF font. The pen follows the edge of each letter.
async function fromFont(text: string, url: string, penWidth: number, signal: AbortSignal): Promise<SignatureArt> {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Font request failed: ${response.status}`)
  const font = parse(await response.arrayBuffer())
  const path = font.getPath(text, 0, 0, FONT_SIZE)
  const { x1, y1, x2, y2 } = path.getBoundingBox()
  const pad = penWidth
  const outline = path.toPathData(1)
  return {
    label: text,
    viewBox: [x1 - pad, y1 - pad, x2 - x1 + pad * 2, y2 - y1 + pad * 2],
    outline,
    strokes: outline.split(/(?=M)/).filter(Boolean).map((d) => ({ d })),
    strokeWidth: penWidth,
  }
}

function timeline(strokes: PenStroke[]) {
  let at = 0
  const spans = strokes.map((stroke) => {
    at += stroke.pause ?? 0
    const from = at
    at += measure(stroke.d) / (stroke.speed ?? 1)
    return { ...stroke, from, to: at }
  })
  return spans.map((s) => ({ ...s, from: s.from / at, to: s.to / at }))
}

function Stroke({ d, from, to, width, progress }: { d: string; from: number; to: number; width?: number; progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [from, to], [0, 1])
  // Round caps leave a dot at zero length, so hide the stroke until it starts.
  const opacity = useTransform(progress, (p) => (p > from ? 1 : 0))
  return <motion.path d={d} strokeWidth={width} style={{ pathLength, opacity }} />
}

export interface SignatureProps {
  /** Your own text. Needs fontUrl. */
  text?: string
  /** TTF, OTF or WOFF (not WOFF2) */
  fontUrl?: string
  /** A hand traced signature. Used when text and fontUrl are not set. */
  art?: SignatureArt
  /** Seconds */
  duration?: number
  delay?: number
  /** Width of the reveal pen in font mode, on a 1000 unit em */
  penWidth?: number
  /** Optional motion value, 0 to 1, to sync other things with the pen */
  progress?: MotionValue<number>
  className?: string
  onComplete?: () => void
}

export function Signature({
  text,
  fontUrl,
  art = odiauiSignature,
  duration = 2.4,
  delay = 0.2,
  penWidth = 80,
  progress: external,
  className,
  onComplete,
}: SignatureProps) {
  const id = React.useId()
  const reduced = useReducedMotion()
  const internal = useMotionValue(0)
  const progress = external ?? internal
  const custom = Boolean(text && fontUrl)
  const [loaded, setLoaded] = React.useState<SignatureArt | null>(null)
  const [failed, setFailed] = React.useState(false)
  const current = custom ? loaded : art

  const done = React.useRef(onComplete)
  React.useEffect(() => {
    done.current = onComplete
  })

  React.useEffect(() => {
    if (!text || !fontUrl) return
    const controller = new AbortController()
    setLoaded(null)
    setFailed(false)
    fromFont(text, fontUrl, penWidth, controller.signal)
      .then(setLoaded)
      .catch(() => {
        if (controller.signal.aborted) return
        setFailed(true)
        done.current?.() // never leave a preloader stuck
      })
    return () => controller.abort()
  }, [text, fontUrl, penWidth])

  const [strokes, setStrokes] = React.useState<ReturnType<typeof timeline>>([])

  React.useEffect(() => {
    if (!current) return
    setStrokes(timeline(current.strokes))
    progress.set(0)
    const controls = animate(progress, 1, {
      duration: reduced ? 0 : duration,
      delay: reduced ? 0 : delay,
      ease: EASE,
      onComplete: () => done.current?.(),
    })
    return () => controls.stop()
  }, [current, duration, delay, reduced, progress])

  // Fills any sliver the pen missed, right at the end.
  const settle = useTransform(progress, [0.97, 1], [0, 1])

  if (custom && failed) return <span className={cn("text-4xl", className)}>{text}</span>
  if (!current) return <span className={cn("block aspect-[3/1] w-full", className)} />

  const [x, y, w, h] = current.viewBox

  return (
    <svg
      role="img"
      aria-label={current.label}
      viewBox={`${x} ${y} ${w} ${h}`}
      className={cn("w-full overflow-visible fill-current", className)}
    >
      <mask id={id} maskUnits="userSpaceOnUse" x={x} y={y} width={w} height={h}>
        <g
          transform={current.strokeTransform}
          fill="none"
          stroke="#fff"
          strokeWidth={current.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {strokes.map((s, i) => (
            <Stroke key={`${current.label}-${i}`} d={s.d} from={s.from} to={s.to} width={s.width} progress={progress} />
          ))}
        </g>
      </mask>
      <path d={current.outline} mask={`url(#${id})`} />
      <motion.path d={current.outline} style={{ opacity: settle }} />
    </svg>
  )
}

export default Signature
