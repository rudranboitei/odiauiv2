import { FRAME, REVEAL, delay } from "./styles";

const STATS = [
  { big: "7 days", small: "Open every week", d: 0 },
  { big: "9 AM – 8 PM", small: "Daily store hours", d: 90 },
  { big: "3.7/5", small: "Google rating", d: 180 },
  { big: "Oakridge", small: "Market Street, New York", d: 270 },
];

export default function Stats() {
  return (
    <div>
      <div className={`${FRAME} grid grid-cols-[1fr_1fr] min-[900px]:grid-cols-[repeat(4,1fr)]`}>
        {STATS.map((s) => (
          <div
            key={s.big}
            data-reveal=""
            style={s.d ? delay(s.d) : undefined}
            className={`border-b border-b-gh-line relative z-1 pt-7 pr-3 pb-7 pl-3.5 min-[900px]:py-8.5 min-[900px]:px-8 ${REVEAL}`}
          >
            <b className="block text-[length:clamp(26px,3.4vw,42px)] font-medium tracking-[-.04em] leading-[1.1]">
              {s.big}
            </b>
            <span className="text-gh-mut text-[14px]">{s.small}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
