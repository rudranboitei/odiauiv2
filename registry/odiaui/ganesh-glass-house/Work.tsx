/* eslint-disable @next/next/no-img-element */
import { getAsset } from "@/lib/assets";
import { Cta, EYEBROW_DOT, FRAME, REVEAL, delay } from "./styles";

const WORK = [
  { img: getAsset("templates/ganesh-glass-house/images/work-1.svg"), alt: "Building glass entrance", pos: "object-[50%_50%]!", span: "min-[700px]:col-[span_7]" },
  { img: getAsset("templates/ganesh-glass-house/images/work-2.svg"), alt: "Glass cleaning service", pos: "object-[50%_40%]!", span: "min-[700px]:col-[span_5]" },
  { img: getAsset("templates/ganesh-glass-house/images/work-3.svg"), alt: "Staircase glass railing", pos: "object-[50%_50%]!", span: "min-[700px]:col-[span_5]" },
  { img: getAsset("templates/ganesh-glass-house/images/work-4.svg"), alt: "Office glass partition", pos: "object-[50%_50%]!", span: "min-[700px]:col-[span_7]" },
];

export default function Work() {
  return (
    <section className="py-18 min-[900px]:py-25">
      <div className={FRAME}>
        <div className="px-3.5 gap-2 relative z-1 grid min-[900px]:px-0 min-[900px]:gap-0 min-[900px]:grid-cols-[1fr_3fr]">
          <div
            data-reveal=""
            style={delay(210)}
            className={`gap-2.5 flex items-center text-[14px] mb-2 min-[900px]:px-8 min-[900px]:mb-0 min-[900px]:mt-1.5 ${REVEAL} ${EYEBROW_DOT}`}
          >
            Our work
          </div>
          <p
            data-reveal=""
            className={`text-[length:clamp(28px,4.4vw,56px)] font-medium tracking-[-.04em] leading-[1.1] max-w-[1100px] min-[900px]:px-8 ${REVEAL}`}
          >
            A look at the glass we supply.
          </p>
        </div>

        <div className="px-3.5 gap-3 relative z-1 grid grid-cols-[1fr_1fr] min-[900px]:px-8 min-[900px]:gap-4 min-[700px]:grid-cols-[repeat(12,1fr)] mt-12.5!">
          {WORK.map((w) => (
            <div
              key={w.alt}
              className={`rounded-[14px] overflow-hidden relative bg-[#14181f] min-h-0 aspect-square min-[700px]:min-h-[340px] min-[700px]:aspect-auto ${w.span} group/pic`}
            >
              <img
                src={w.img}
                alt={w.alt}
                loading="lazy"
                className={`inset-0 absolute w-full h-full object-cover [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] group-hover/pic:[transform:scale(1.03)] ${w.pos}`}
              />
              <span className="py-1.5 px-[13px] absolute left-3.5 bottom-3.5 z-2 text-white text-[14px] bg-[rgba(10,12,16,.45)] backdrop-blur-[8px] rounded-full">
                {w.alt}
              </span>
            </div>
          ))}
        </div>

        <div data-reveal="" style={delay(70)} className={`px-3.5 relative z-1 mt-10 min-[900px]:px-8 ${REVEAL}`}>
          <Cta href="/gallery" label="See full gallery" />
        </div>
      </div>
    </section>
  );
}
