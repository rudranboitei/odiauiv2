/* eslint-disable @next/next/no-img-element */
import { getAsset } from "@/lib/assets";
import { FRAME, REVEAL_Z, delay } from "./styles";

const IG_URL = "https://www.instagram.com/sridharabiswal";
const TILES = [
  { d: 0, copy: true },
  { d: 90 },
  { d: 180 },
  { d: 270, copy: true },
  { d: 360 },
  { d: 450 },
  { d: 0, copy: true },
  { d: 90 },
  { d: 180 },
];

const ICON =
  "inline [vertical-align:baseline] flex-none stroke-current fill-none stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]";

export default function Instagram() {
  return (
    <section className="pt-17.5">
      <div className={FRAME}>
        <div className="relative z-1 flex items-center justify-center gap-y-4 gap-x-5.5 flex-wrap pr-3.5 pb-7 pl-3.5 min-[900px]:px-8">
          <div className="p-0.5 w-13 h-13 rounded-[50%] bg-[image:conic-gradient(#f9ce34,#ee2a7b,#6228d7,#f9ce34)]">
            <span className="border-2 border-gh-page grid items-center justify-items-center w-full h-full rounded-[50%] bg-[#101319] text-white">
              <svg viewBox="0 0 48 48" className="inline [vertical-align:baseline] w-6 h-6 fill-none stroke-white">
                <use href="#lg"></use>
              </svg>
            </span>
          </div>
          <div>
            <h3 className="font-semibold tracking-[-.02em] leading-[1.05] text-[19px]">@sridharabiswal</h3>
            <small className="block text-gh-mut text-[13px] font-normal mt-0.5">
              Fresh work and store updates on Instagram
            </small>
          </div>
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener"
            className="py-2.5 px-4.5 gap-2 inline-flex items-center bg-[#0a7cff] text-white rounded-[6px] text-[14.5px] font-medium"
          >
            <svg className={`${ICON} w-4 h-4`}>
              <use href="#ig"></use>
            </svg>
            Follow
          </a>
        </div>

        <div className="relative z-1">
          <div className="grid grid-cols-[repeat(3,1fr)] min-[1200px]:grid-cols-[repeat(9,1fr)]">
            {TILES.map((t, i) => (
              <a
                key={i}
                href={IG_URL}
                target="_blank"
                rel="noopener"
                aria-label="View on Instagram"
                data-reveal="z"
                style={t.d ? delay(t.d) : undefined}
                className={`relative block aspect-[3/4] overflow-hidden bg-[#14181f] ${REVEAL_Z} after:inset-0 after:content-[''] after:absolute after:bg-[rgba(10,12,16,0)] after:[transition:background_.25s] hover:after:bg-[rgba(10,12,16,.42)] group/a`}
              >
                <img
                  src={getAsset(`templates/ganesh-glass-house/images/ig-${i + 1}.svg`)}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover [transition:transform_.6s] group-hover/a:[transform:scale(1.07)] object-[50%_50%]!"
                />
                <svg
                  className={`${ICON} w-7 h-7 absolute z-2 left-1/2 top-1/2 mt-[-14px] ml-[-14px] text-white opacity-0 [transition:opacity_.25s] group-hover/a:opacity-100`}
                >
                  <use href="#ig"></use>
                </svg>
                {t.copy && (
                  <svg
                    viewBox="0 0 24 24"
                    className={`${ICON} w-4.5 h-4.5 absolute z-2 left-1/2 top-2.5 mt-[-14px] ml-[-14px] text-white opacity-0 [transition:opacity_.25s] right-2.5 [filter:drop-shadow(0_1px_3px_rgba(0,0,0,.5))] min-[900px]:top-3.5 min-[900px]:right-3.5 group-hover/a:opacity-100`}
                  >
                    <rect x="8" y="8" width="12" height="12" rx="2"></rect>
                    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
                  </svg>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
