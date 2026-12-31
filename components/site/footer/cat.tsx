import type { Coat } from "./data";

/** A round cat drawn in a 100×100 box. Its body circle is centred at (50, 56) with radius 42. */
export function Cat({ coat }: { coat: Coat }) {
  const { fur, light, mark, eye, pattern } = coat;
  const tail = "M84 76C104 74 104 50 92 44";

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full overflow-visible">
      {/* Tail */}
      <path d={tail} fill="none" stroke={pattern === "mask" ? mark : fur} strokeWidth="11" strokeLinecap="round" />
      {/* Ears */}
      <path d="M14 40Q12 6 20 7Q32 9 44 18Z" fill={pattern === "mask" || pattern === "patch" ? mark : fur} />
      <path d="M86 40Q88 6 80 7Q68 9 56 18Z" fill={pattern === "mask" ? mark : fur} />
      <path d="M20 30Q19 14 23 15Q29 16 35 21Z M80 30Q81 14 77 15Q71 16 65 21Z" fill="#f4a3a8" />
      <circle cx="50" cy="56" r="42" fill={fur} />
      {pattern === "stripes" && (
        <path
          d="M50 16v13 M38 18l3 11 M62 18l-3 11 M10 52h11 M11 64l10-2 M90 52H79 M89 64l-10-2"
          stroke={mark}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      )}
      {pattern === "patch" && (
        <>
          <path d="M56 15Q84 20 90 46Q70 54 60 40Q52 28 56 15Z" fill={mark} />
          <path d="M9 60Q24 56 30 72Q30 86 24 89Q10 78 9 60Z" fill="#3f3a36" />
        </>
      )}
      {pattern === "mask" && <ellipse cx="50" cy="56" rx="27" ry="23" fill={mark} />}
      <ellipse cx="50" cy="67" rx="19" ry="13" fill={light} />

      {/* Wide eyes show while the cat is flying. */}
      <g className="group-data-air:hidden">
        {[34, 66].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="51" rx="6" ry="7.5" fill={eye} />
            <circle cx={x + 2} cy="48" r="2" fill="#fff" />
          </g>
        ))}
        <path d="M50 65v4 M50 69q-4 5-9 1 M50 69q4 5 9 1" fill="none" stroke="#3b2a24" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g className="hidden group-data-air:block">
        {[34, 66].map((x) => (
          <g key={x}>
            <circle cx={x} cy="50" r="10" fill="#fff" stroke="#3b2a24" strokeWidth="1.5" />
            <circle cx={x} cy="51" r="4" fill="#111" />
          </g>
        ))}
        <ellipse cx="50" cy="72" rx="5" ry="6" fill="#7a2e3a" />
      </g>
      <path d="M45 61h10l-5 5Z" fill="#ee7f88" />
      <path d="M29 65L4 60 M29 70L5 73 M71 65l25-5 M71 70l24 3" stroke="#8b8b8b" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="24" cy="63" r="5" fill="#f47c8a" opacity="0.3" />
      <circle cx="76" cy="63" r="5" fill="#f47c8a" opacity="0.3" />
      {/* Paws */}
      <ellipse cx="36" cy="93" rx="11" ry="7" fill={light} />
      <ellipse cx="64" cy="93" rx="11" ry="7" fill={light} />
      <path d="M32 92v5 M39 92v5 M60 92v5 M67 92v5" stroke="#00000033" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
