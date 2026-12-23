import { Cta, EYEBROW_DOT, FRAME, REVEAL, delay } from "./styles";

const REVIEWS = [
  {
    stars: 5,
    text: "Good quality glass and quick service. The staff explained the options clearly and the work was done on time.",
    tag: "Glass Work",
    d: 0,
  },
  {
    stars: 4,
    text: "Found the glass sheets I needed at a fair price. Easy to find at Sahoo Market and open late.",
    tag: "Glass Sheets",
    d: 90,
  },
  {
    stars: 4,
    text: "Helpful team for building materials and glass in one place. Would visit again.",
    tag: "Building Materials",
    d: 180,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-18 min-[900px]:py-25">
      <div className={`${FRAME} text-center`}>
        <div
          data-reveal=""
          className={`px-3.5 gap-2.5 relative z-1 flex items-center text-[14px] mb-6.5 justify-center min-[900px]:px-0 ${REVEAL} ${EYEBROW_DOT}`}
        >
          Customer Reviews
        </div>
        <h2
          style={delay(70)}
          data-reveal=""
          className={`px-3.5 font-medium tracking-[-.04em] leading-[1.1] relative z-1 text-[length:clamp(28px,4.4vw,56px)] max-w-[1100px] min-[900px]:px-0 ${REVEAL} my-0! mx-auto!`}
        >
          You’re in safe hands.
        </h2>

        <div className="px-3.5 relative z-1 text-[40px] font-semibold tracking-[-.03em] leading-[1] mt-6.5 min-[900px]:px-0">
          <span className="text-[#4285f4]!">G</span>
          <span className="text-[#ea4335]!">o</span>
          <span className="text-[#fbbc04]!">o</span>
          <span className="text-[#4285f4]!">g</span>
          <span className="text-[#34a853]!">l</span>
          <span className="text-[#ea4335]!">e</span>
        </div>
        <div className="px-3.5 gap-3.5 relative z-1 flex items-center text-[15px] min-[900px]:px-0 justify-center! mt-2!">
          <span className="text-[#fbbc04] tracking-[2px]">★★★★</span>
          <span className="text-[#aaa]!">★</span>
          <span className="text-gh-mut!">3.7/5</span>
        </div>

        <div className="px-3.5 gap-3.5 relative z-1 grid mt-10 text-left min-[900px]:px-8 min-[900px]:grid-cols-[repeat(3,1fr)] min-[700px]:grid-cols-[1fr_1fr]">
          {REVIEWS.map((r) => (
            <div
              key={r.tag}
              data-reveal=""
              style={r.d ? delay(r.d) : undefined}
              className="p-6.5 gap-4 border border-gh-line bg-gh-card rounded-[6px] flex flex-col text-gh-mut text-[15.5px] leading-[1.5] [transition:transform_.35s,box-shadow_.35s] group-[.js]/html:[transition:opacity_.8s_cubic-bezier(.2,.7,.2,1),transform_.8s_cubic-bezier(.2,.7,.2,1)] group-[.js]/html:opacity-0 group-[.js]/html:[transform:translateY(34px)] group-[.js]/html:[transition-delay:var(--d,0ms)] group-[.js]/html:motion-reduce:transition-none! group-[.js]/html:motion-reduce:opacity-100! group-[.js]/html:motion-reduce:transform-none! group-[.js]/html:data-[vis]:opacity-100 group-[.js]/html:data-[vis]:transform-none hover:[transform:translateY(-6px)] hover:shadow-[0_14px_30px_rgba(0,0,0,.09)] group-[.js]/html:data-[vis]:hover:[transform:translateY(-6px)]"
            >
              <div className="text-[#fbbc04] tracking-[2px]">
                {"★".repeat(r.stars)}
                {r.stars < 5 && <span className="text-[#ccc]!">★</span>}
              </div>
              <p>{r.text}</p>
              <div className="gap-2.5 flex justify-between items-center mt-auto text-gh-ink">
                <b className="font-medium!">Customer Name</b>
                <span className="py-[5px] px-[11px] border border-gh-line bg-gh-seg rounded-[6px] text-[13px] text-gh-mut">
                  {r.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="px-3.5 relative z-1 min-[900px]:px-0 text-gh-mut! text-[14px]! mt-4.5!">
          Sample reviews shown. Replace them with real customer reviews.
        </p>
        <div className="px-3.5 relative z-1 min-[900px]:px-0 mt-6.5!">
          <Cta href="https://share.google/dt6r5V1WmGOP2hhdI" label="Read reviews on Google" />
        </div>
      </div>
    </section>
  );
}
