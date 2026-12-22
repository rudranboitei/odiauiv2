import type { ReactElement } from "react";

export type InkVariant = "knife" | "scoot";

const K = "#0b0b0d";

/** Gradients shared by the character, the tail and the drops. Ids are prefixed so several runners can live on one page. */
export function InkDefs({ uid }: { uid: string }) {
  return (
    <defs>
      <radialGradient id={`${uid}-ink`} cx="32%" cy="24%" r="85%">
        <stop offset="0" stopColor="#62636c" />
        <stop offset=".2" stopColor="#2a2a30" />
        <stop offset=".55" stopColor="#0b0b0d" />
        <stop offset="1" stopColor="#000" />
      </radialGradient>
      <radialGradient id={`${uid}-eye`} cx="38%" cy="30%" r="80%">
        <stop offset="0" stopColor="#fff" />
        <stop offset="1" stopColor="#cfd4dc" />
      </radialGradient>
      <linearGradient id={`${uid}-mouth`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5c0f24" />
        <stop offset="1" stopColor="#d4506b" />
      </linearGradient>
      <linearGradient id={`${uid}-steel`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6f8fa" />
        <stop offset=".5" stopColor="#aab1b9" />
        <stop offset="1" stopColor="#5d636b" />
      </linearGradient>
      <linearGradient id={`${uid}-hi`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".95" />
        <stop offset="1" stopColor="#fff" stopOpacity=".05" />
      </linearGradient>
      <linearGradient id={`${uid}-tail`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a3a41" />
        <stop offset=".4" stopColor="#0c0c0e" />
        <stop offset="1" stopColor="#000" />
      </linearGradient>
      <radialGradient id={`${uid}-drop`} cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#55565e" />
        <stop offset=".4" stopColor="#111114" />
        <stop offset="1" stopColor="#000" />
      </radialGradient>
    </defs>
  );
}

function Limb({ d, hd }: { d: string; hd: string }) {
  return (
    <>
      <path d={d} stroke={K} strokeWidth={5} />
      <path d={hd} stroke="#fff" strokeOpacity={0.27} strokeWidth={1.2} />
    </>
  );
}

function Cleaver({ uid, x, y, r }: { uid: string; x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect x={-6} y={-12} width={12} height={10} rx={1.6} fill={`url(#${uid}-steel)`} stroke={K} strokeWidth={1.3} />
      <path d="M-3.6-10.4v6" stroke="#fff" strokeOpacity={0.9} strokeWidth={1.1} strokeLinecap="round" />
      <path d="M0-2v4" stroke={K} strokeWidth={3.5} strokeLinecap="round" />
    </g>
  );
}

function Head({ uid }: { uid: string }) {
  return (
    <>
      <circle cx={32} cy={24} r={18} fill={`url(#${uid}-ink)`} />
      <path d="M16 13q4-7 11-8" stroke={K} strokeWidth={5} strokeLinecap="round" fill="none" />
      <path d="M16.8 11.8q3.6-5.4 9.4-6.8" stroke="#fff" strokeOpacity={0.4} strokeWidth={1.3} strokeLinecap="round" fill="none" />
      <ellipse cx={26} cy={22} rx={6.5} ry={8.5} transform="rotate(-16 26 22)" fill={`url(#${uid}-eye)`} />
      <ellipse cx={40} cy={22} rx={6.5} ry={8.5} transform="rotate(16 40 22)" fill={`url(#${uid}-eye)`} />
      <ellipse cx={28.6} cy={24} rx={2.8} ry={3.8} fill="#050507" />
      <ellipse cx={42.6} cy={24} rx={2.8} ry={3.8} fill="#050507" />
      <circle cx={27.6} cy={22.3} r={1.15} fill="#fff" />
      <circle cx={41.6} cy={22.3} r={1.15} fill="#fff" />
      <path d="M18 30c3 13 25 13 28 0z" fill={`url(#${uid}-mouth)`} />
      <path d="M18 30L21 35 24 31 27 36 30 31.5 33 36 36 31.5 39 36 42 31 45 35 46 30Z" fill="#f6f7f9" />
      <path d="M19.5 18.5q2.6-7.2 10-9.4" stroke={`url(#${uid}-hi)`} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <path d="M47.4 26.5q-1 8.4-8.6 13.2" stroke="#a3a5b2" strokeOpacity={0.5} strokeWidth={1.4} fill="none" strokeLinecap="round" />
    </>
  );
}

function BodyGloss({ uid }: { uid: string }) {
  return (
    <path
      d="M24.6 41.4q2.8-3.4 7.6-3.8"
      stroke={`url(#${uid}-hi)`}
      strokeWidth={1.7}
      fill="none"
      strokeLinecap="round"
      opacity={0.85}
    />
  );
}

export interface InkCharacterProps {
  uid: string;
  variant: InkVariant;
  /** "stand" while thinking, "run" while writing. */
  pose: "stand" | "run";
}

/** The glossy black ink character. Limb and wheel motion is CSS (see inky.css). */
export function InkCharacter({ uid, variant, pose }: InkCharacterProps): ReactElement {
  const stand = pose === "stand";
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={stand ? "inky-svg inky-stand" : "inky-svg"}
      style={{ display: "block", width: "100%", height: "100%", overflow: "visible" }}
    >
      {variant === "knife" ? (
        <>
          <g fill="none" strokeLinecap="round">
            <g className="inky-lg">
              <Limb d="M27 50l-1 9" hd="M26 50l-1 9" />
            </g>
            <g className="inky-lg inky-r">
              <Limb d="M37 50l1 9" hd="M36 50l1 9" />
            </g>
            <g className="inky-sw">
              <Limb d="M22 40q-9-2-11-14" hd="M21.2 39.4q-8.4-2-10.4-13.6" />
              <Cleaver uid={uid} x={11} y={26} r={-28} />
            </g>
            <g className="inky-sw inky-r">
              <Limb d="M42 40q9-2 11-14" hd="M41.2 39.4q8.4-2 10.4-13.6" />
              <Cleaver uid={uid} x={53} y={26} r={28} />
            </g>
          </g>
          <ellipse cx={32} cy={45} rx={11} ry={9} fill={`url(#${uid}-ink)`} />
          <BodyGloss uid={uid} />
          <Head uid={uid} />
          <path className="inky-tg" d="M28 36q-8 8-14 5q4-5 14-2z" fill="#e8758a" />
        </>
      ) : (
        <>
          <g className="inky-fl">
            <path d="M24 33q-9-1-15 6" stroke="#121216" strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d="M23.4 32q-8.6-.8-14 5.4" stroke="#fff" strokeOpacity={0.3} strokeWidth={1.1} fill="none" strokeLinecap="round" />
          </g>
          <path d="M48 55L45 32M40 32h10" stroke={`url(#${uid}-steel)`} strokeWidth={3} fill="none" strokeLinecap="round" />
          <rect x={8} y={54} width={42} height={4} rx={2} fill="#15151a" />
          <rect x={10} y={54.5} width={38} height={1} rx={0.5} fill="#fff" opacity={0.4} />
          <g className="inky-wh" style={{ transformOrigin: "12px 60px" }}>
            <circle cx={12} cy={60} r={4} fill={`url(#${uid}-ink)`} />
            <path d="M12 57v6" stroke="#fff" strokeOpacity={0.8} strokeWidth={1.2} />
          </g>
          <g className="inky-wh" style={{ transformOrigin: "47px 60px" }}>
            <circle cx={47} cy={60} r={4} fill={`url(#${uid}-ink)`} />
            <path d="M47 57v6" stroke="#fff" strokeOpacity={0.8} strokeWidth={1.2} />
          </g>
          <g fill="none" strokeLinecap="round">
            <Limb d="M27 50v4" hd="M26 50v4" />
            <Limb d="M35 50v4" hd="M34 50v4" />
            <Limb d="M37 41L45 33" hd="M36.4 40L44.2 32.4" />
          </g>
          <ellipse cx={31} cy={45} rx={10} ry={8} fill={`url(#${uid}-ink)`} />
          <BodyGloss uid={uid} />
          <Head uid={uid} />
          <g className="inky-spd" fill="none" stroke={K} strokeWidth={1.4} strokeLinecap="round">
            <path d="M0 34h7M1 41h5" />
          </g>
        </>
      )}
    </svg>
  );
}

export default InkCharacter;
