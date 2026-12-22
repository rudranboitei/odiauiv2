import { Fragment, type CSSProperties, type ReactNode } from "react";

export interface BaseProps {
  text: string;
  className?: string;
}

/** Visually hidden text for screen readers. */
export const srOnly: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
  userSelect: "none",
};

/** Splits a string into user-perceived characters (keeps emoji and accents intact). */
export const graphemes = (s: string) =>
  typeof Intl !== "undefined" && "Segmenter" in Intl
    ? Array.from(new Intl.Segmenter().segment(s), (x) => x.segment)
    : Array.from(s);

/**
 * Splits text into characters while keeping words unbroken and giving screen
 * readers the plain string. `render` receives each character and its index.
 */
export function Chars({
  text,
  render,
}: {
  text: string;
  render: (c: string, i: number) => ReactNode;
}) {
  let i = 0;
  return (
    <>
      <span style={srOnly}>{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, wi) => (
          <Fragment key={wi}>
            {wi > 0 && " "}
            <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
              {graphemes(word).map((c) => {
                const n = i++;
                return <Fragment key={n}>{render(c, n)}</Fragment>;
              })}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}

export default Chars;
