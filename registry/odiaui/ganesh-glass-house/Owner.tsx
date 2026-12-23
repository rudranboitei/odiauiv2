/* eslint-disable @next/next/no-img-element */
import { getAsset } from "@/lib/assets";
import { EYEBROW_DOT, FRAME, REVEAL, REVEAL_R, delay } from "./styles";

const FACTS = [
  { k: "Store", v: "Sahoo Market, Kuakhia", d: 0, cls: "border-t" },
  { k: "City", v: "Kuakhia, Odisha", d: 70, cls: "border-t" },
  { k: "Open", v: "Every day, 9 AM – 8 PM", d: 140, cls: "border-t border-b" },
];

const ICON =
  "inline [vertical-align:baseline] w-4.5 h-4.5 flex-none stroke-current fill-none stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]";

export default function Owner() {
  return (
    <div className="overflow-x-clip">
      <section data-reveal="r" className={`py-20 ${REVEAL_R}`}>
        <div className={FRAME}>
          <div className="px-3.5 gap-2 relative z-1 grid min-[900px]:px-0 min-[900px]:gap-0 min-[900px]:grid-cols-[1fr_3fr]">
            <div
              data-reveal=""
              style={delay(70)}
              className={`gap-2.5 flex items-center text-[14px] mb-2 min-[900px]:px-8 min-[900px]:mb-0 min-[900px]:mt-1.5 ${REVEAL} ${EYEBROW_DOT}`}
            >
              Meet the owner
            </div>
            <div className="gap-7 grid items-stretch min-[900px]:gap-0 min-[900px]:grid-cols-[1fr_2fr]">
              <div className="relative rounded-[20px] overflow-hidden aspect-[4/5] bg-[#101319] text-white grid items-center justify-items-center isolate min-[900px]:px-8 min-[900px]:aspect-auto min-[900px]:h-full min-[900px]:min-h-[560px] before:inset-0 before:content-[''] before:absolute before:z-[-1] before:bg-[image:linear-gradient(115deg,transparent_0_30%,rgba(255,255,255,.07)_30%_31%,transparent_31%_52%,rgba(255,255,255,.05)_52%_53%,transparent_53%),_linear-gradient(160deg,#16314a,#0b0d12_70%)]">
                <img
                  src={getAsset("templates/ganesh-glass-house/images/owner.svg")}
                  alt="Sridhar Biswal, owner of Ganesh Glass House"
                  className="inset-0 absolute w-full h-full object-cover z-1"
                />
              </div>
              <div className="gap-8.5 flex flex-col justify-between min-[900px]:px-8">
                <div>
                  <h2 className="font-medium tracking-[-.05em] leading-[1.05] text-[length:clamp(38px,5.6vw,76px)]">
                    Sridhar Biswal
                  </h2>
                  <p className="text-gh-mut mt-3">Owner, Ganesh Glass House</p>
                </div>
                <p className="text-[length:clamp(19px,2vw,24px)] leading-[1.4] max-w-[640px] tracking-[-.03em]">
                  Visit the store at Sahoo Market, or call to talk about your glass and building material needs.
                </p>
                <ul className="list-none max-w-[560px]">
                  {FACTS.map((f) => (
                    <li
                      key={f.k}
                      data-reveal=""
                      style={f.d ? delay(f.d) : undefined}
                      className={`py-[15px] gap-5 ${f.cls} border-t-gh-line border-b-gh-line flex justify-between text-[15px] ${REVEAL}`}
                    >
                      <span className="text-gh-mut">{f.k}</span>
                      <b className="font-medium text-right">{f.v}</b>
                    </li>
                  ))}
                </ul>
                <div data-reveal="" className={`gap-2.5 flex flex-wrap ${REVEAL}`}>
                  <a
                    href="tel:+919937188441"
                    className="py-[13px] px-5.5 gap-2 inline-flex items-center rounded-full text-[15px] font-medium bg-gh-btn text-gh-onbtn"
                  >
                    <svg className={ICON}>
                      <use href="#ph"></use>
                    </svg>
                    Call now
                  </a>
                  <a
                    href="https://www.instagram.com/sridharabiswal"
                    target="_blank"
                    rel="noopener"
                    className="py-[13px] px-5.5 gap-2 inline-flex items-center rounded-full text-[15px] font-medium bg-gh-seg"
                  >
                    <svg className={ICON}>
                      <use href="#ig"></use>
                    </svg>
                    @sridharabiswal
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
