/**
 * Flat, offline placeholder artwork (inline SVG, no gradients, no external images).
 * Swap any of these for your own photos: every component takes image props.
 */

const enc = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

const wrap = (inner: string, w = 120, h = 120) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;

/** One person: flat background, head and shoulders. */
export function portrait(bg: string, skin: string, shade: string) {
  return enc(
    wrap(
      `<rect width="120" height="120" fill="${bg}"/>` +
        `<ellipse cx="60" cy="116" rx="40" ry="38" fill="${shade}"/>` +
        `<circle cx="60" cy="52" r="21" fill="${skin}"/>`,
    ),
  );
}

/** Two people side by side (group / couple cover). */
export function duo(
  bg: string,
  shade: string,
  skins: [string, string] = ["#e7bc96", "#d9a47a"],
) {
  return enc(
    wrap(
      `<rect width="120" height="120" fill="${bg}"/>` +
        `<ellipse cx="38" cy="108" rx="28" ry="34" fill="${shade}"/>` +
        `<ellipse cx="84" cy="110" rx="30" ry="34" fill="${shade}"/>` +
        `<circle cx="38" cy="56" r="15" fill="${skins[0]}"/>` +
        `<circle cx="84" cy="60" r="15" fill="${skins[1]}"/>`,
    ),
  );
}

/** A calm beach scene for the Puri trip cover. */
export function beach() {
  return enc(
    wrap(
      `<rect width="320" height="210" fill="#dfe7e6"/>` +
        `<circle cx="236" cy="66" r="26" fill="#ef9a72"/>` +
        `<rect y="112" width="320" height="64" fill="#6d8ba0"/>` +
        `<rect y="150" width="320" height="26" fill="#58798f"/>` +
        `<rect y="176" width="320" height="34" fill="#e4d3b3"/>`,
      320,
      210,
    ),
  );
}

export const art = {
  personA: portrait("#d8c3b2", "#b9805c", "#2f4a5c"),
  personB: portrait("#c9d3cf", "#8a5a40", "#3b3a36"),
  personC: portrait("#e0d0c4", "#cf9b76", "#7a3f2e"),
  beach: beach(),
};

/** Use a data URI as a CSS background. */
export const cssArt = (uri: string) => `url("${uri}") center / cover no-repeat`;
