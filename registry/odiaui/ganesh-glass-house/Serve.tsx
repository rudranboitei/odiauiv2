/* eslint-disable @next/next/no-img-element */
import { getAsset } from "@/lib/assets";
import { Eyebrow, FRAME, REVEAL, delay } from "./styles";

const SEGMENTS = [
  {
    title: "Commercial",
    text: "Glass and building materials for shops, offices and other commercial spaces.",
    img: getAsset("templates/ganesh-glass-house/images/facade-fitting.svg"),
    pos: "40% 50%",
    d: 0,
    on: true,
  },
  {
    title: "Residential",
    text: "Glass and building materials for homes and home improvement work.",
    img: getAsset("templates/ganesh-glass-house/images/home-interior.svg"),
    pos: "50% 50%",
    d: 70,
    on: false,
  },
];

export default function Serve() {
  return (
    <section data-reveal="" className={`py-18 min-[900px]:py-25 ${REVEAL}`}>
      <div className={FRAME}>
        <Eyebrow d={140} className="px-3.5 relative z-1 mb-6.5 min-[900px]:px-8">
          Who we serve
        </Eyebrow>
        <div className="px-3.5 gap-8.5 relative z-1 grid min-[900px]:px-0 min-[900px]:gap-0 min-[900px]:grid-cols-[1fr_1fr] min-[900px]:items-start">
          <div data-reveal="" style={delay(140)} className={`${REVEAL} min-[900px]:px-8`}>
            {SEGMENTS.map((s, i) => (
              <div
                key={s.title}
                data-s={i}
                data-img={s.img}
                data-pos={s.pos}
                data-reveal=""
                data-on={s.on ? "" : undefined}
                style={s.d ? delay(s.d) : undefined}
                className={`border-l-2 border-l-gh-line pt-1.5 pb-1.5 pl-6 mb-5.5 cursor-pointer text-[#b5b5b5] [transition:color_.2s] data-[on]:text-gh-ink data-[on]:[border-color:var(--color-gh-ink)] ${REVEAL} group/sv`}
              >
                <h3 className="font-medium tracking-[-.04em] leading-[1.05] text-[length:clamp(36px,4.6vw,56px)]">
                  {s.title}
                </h3>
                <p className="hidden mt-3.5 text-gh-ink max-w-[440px] text-[17px] group-data-[on]/sv:block">{s.text}</p>
              </div>
            ))}
          </div>
          <div
            id="si"
            data-reveal=""
            style={delay(210)}
            className={`rounded-[14px] overflow-hidden relative bg-[#14181f] min-h-0 aspect-[4/3] w-full min-[900px]:px-8 min-[900px]:min-h-[420px] min-[900px]:aspect-[16/11] min-[900px]:w-auto ${REVEAL} group/pic`}
          >
            <img
              src={getAsset("templates/ganesh-glass-house/images/facade-fitting.svg")}
              alt=""
              loading="lazy"
              className="inset-0 absolute w-full h-full object-cover [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] group-hover/pic:[transform:scale(1.03)] object-[40%_50%]!"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
