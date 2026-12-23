import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/** sets the stagger delay used by the scroll-reveal classes */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const SHOW =
  "group-[.js]/html:[transition:opacity_.8s_cubic-bezier(.2,.7,.2,1),transform_.8s_cubic-bezier(.2,.7,.2,1)] group-[.js]/html:[transition-delay:var(--d,0ms)] group-[.js]/html:data-[vis]:opacity-100 group-[.js]/html:data-[vis]:transform-none group-[.js]/html:motion-reduce:opacity-100! group-[.js]/html:motion-reduce:transform-none! group-[.js]/html:motion-reduce:transition-none!";

/** scroll-reveal variants (pair with data-reveal) */
export const REVEAL = `group-[.js]/html:opacity-0 group-[.js]/html:[transform:translateY(34px)] ${SHOW}`;
export const REVEAL_L = `group-[.js]/html:opacity-0 group-[.js]/html:[transform:translateX(-40px)] ${SHOW}`;
export const REVEAL_R = `group-[.js]/html:opacity-0 group-[.js]/html:[transform:translateX(40px)] ${SHOW}`;
export const REVEAL_Z = `group-[.js]/html:opacity-0 group-[.js]/html:[transform:scale(.94)] ${SHOW}`;

/** the page container with the vertical grid lines */
export const FRAME =
  "px-[var(--pad)] mx-auto relative max-w-[1824px] before:inset-y-0 before:inset-x-[var(--pad)] before:border-r before:border-l before:border-r-gh-line before:border-l-gh-line before:content-[''] before:absolute before:pointer-events-none before:z-0 before:bg-[image:linear-gradient(90deg,var(--color-gh-line)_1px,transparent_1px)] before:bg-[size:50%_100%] min-[900px]:before:bg-[size:25%_100%]";

/** big section heading */
export const BIG =
  "text-[length:clamp(28px,4.4vw,56px)] font-medium tracking-[-.04em] leading-[1.1] max-w-[1100px]";

const DOT =
  "before:content-[''] before:w-2 before:h-2 before:rounded-[50%] before:bg-gh-brand before:animate-gh-pulse2-1 motion-reduce:before:animate-none!";

export function Eyebrow({
  children,
  d,
  className = "",
}: {
  children: ReactNode;
  d?: number;
  className?: string;
}) {
  return (
    <div
      data-reveal=""
      style={d ? delay(d) : undefined}
      className={`gap-2.5 flex items-center text-[14px] ${DOT} ${REVEAL} ${className}`}
    >
      {children}
    </div>
  );
}

export const EYEBROW_DOT = DOT;

export function CtaInner({ label, light = false, glow = false }: { label: string; light?: boolean; glow?: boolean }) {
  const bg = light ? "bg-white text-[#111]" : "bg-gh-btn text-gh-onbtn";
  return (
    <>
      <b
        className={`py-[11px] px-5 font-medium ${bg} rounded-full text-[15px] leading-[1.4] [transition:transform_.25s,box-shadow_.25s] group-hover/cta:[transform:translateY(-2px)] ${
          glow ? "group-hover/cta:shadow-[0_8px_22px_rgba(0,0,0,.3)]" : ""
        }`}
      >
        {label}
      </b>
      <i
        className={`w-11 h-11 rounded-[50%] ${bg} grid items-center justify-items-center not-italic [transition:transform_.25s] group-hover/cta:[transform:translateX(3px)]`}
      >
        <svg
          viewBox="0 0 24 24"
          className="inline [vertical-align:baseline] w-4.5 h-4.5 stroke-current fill-none stroke-[2] [stroke-linecap:round] [stroke-linejoin:round]"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </i>
    </>
  );
}

/** pill button with the round arrow. Internal paths use next/link, everything else a plain <a>. */
export function Cta({
  href,
  label,
  light,
  glow,
  className = "",
}: {
  href: string;
  label: string;
  light?: boolean;
  glow?: boolean;
  className?: string;
}) {
  const cls = `gap-1.5 inline-flex items-center ${className} group/cta`;
  const inner = <CtaInner label={label} light={light} glow={glow} />;
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {inner}
    </a>
  );
}
