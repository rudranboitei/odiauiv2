/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import { getAsset } from "@/lib/assets";
import { Cta, Eyebrow, FRAME, REVEAL, delay } from "./styles";

const TABS = ["Glass", "Sheets", "Materials"];

const PANELS = [
  {
    title: "Glass Products",
    text: "Glass products for your home or business, supplied to match what you need.",
    cta: { href: "#enquiry", label: "Get a free quote" },
    items: ["Glass supply", "Glass-related requirements", "Walk in or call for availability"],
    img: getAsset("templates/ganesh-glass-house/images/glass-samples.svg"),
    alt: "Glass Products",
    pos: "object-[50%_50%]!",
    dText: 0,
    dImg: 70,
  },
  {
    title: "Glass Sheets",
    text: "Glass sheets available at our store at Market Street.",
    cta: { href: "#enquiry", label: "Get a free quote" },
    items: ["Glass sheets for different needs", "Supply for homes and businesses", "Ask us about sizes and thickness"],
    img: getAsset("templates/ganesh-glass-house/images/glass-workshop.svg"),
    alt: "Glass Sheets",
    pos: "object-[40%_50%]!",
    dText: 140,
    dImg: 210,
  },
  {
    title: "Building Materials",
    text: "Building materials along with glass, so you can source more from one place.",
    cta: { href: "tel:+15550192834", label: "Call now to book" },
    items: ["Building materials", "Glass supply", "Call us to check what is in stock"],
    img: getAsset("templates/ganesh-glass-house/images/service-materials.svg"),
    alt: "Building Materials",
    pos: "object-[50%_55%]!",
    dText: 0,
    dImg: 70,
  },
];

const CHECK_ICON = getAsset("templates/ganesh-glass-house/icons/check.svg");

const CHECK =
  "py-[15px] gap-3.5 border-b border-b-gh-line flex text-gh-mut text-[15px] before:content-[''] before:w-4.5 before:h-4.5 before:flex-none before:mt-0.5 before:bg-gh-ink gh-check";

const CHECK_STYLE = { "--gh-check-icon": `url("${CHECK_ICON}")` } as CSSProperties;

export default function Services() {
  return (
    <section id="services" className="py-18 min-[900px]:py-25">
      <div className={FRAME}>
        <div className="gap-4 relative z-1 flex justify-between items-start flex-wrap min-[900px]:px-8">
          <Eyebrow d={140} className="mb-6.5">
            Our services
          </Eyebrow>
          <div role="tablist" className="p-[5px] gap-0.5 border border-gh-line inline-flex bg-gh-seg rounded-full">
            {TABS.map((t, i) => (
              <button
                key={t}
                role="tab"
                aria-selected={i === 0}
                data-t={i}
                className="py-[9px] px-4.5 tracking-[normal] text-gh-mut text-[15px] rounded-full cursor-pointer [transition:background_.2s,color_.2s] aria-selected:bg-gh-card aria-selected:text-gh-ink aria-selected:shadow-[0_1px_3px_rgba(0,0,0,.08)]"
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {PANELS.map((p, i) => (
          <div
            key={p.title}
            data-pn=""
            data-on={i === 0 ? "" : undefined}
            className="px-3.5 relative z-1 hidden data-[on]:block data-[on]:animate-gh-up-2 min-[900px]:px-0"
          >
            <div className="gap-8.5 grid min-[900px]:gap-0 min-[900px]:grid-cols-[1fr_1fr] min-[900px]:items-start">
              <div
                data-reveal=""
                style={p.dText ? delay(p.dText) : undefined}
                className={`${REVEAL} min-[900px]:px-8`}
              >
                <h3 className="font-medium tracking-[-.04em] leading-[1.05] text-[length:clamp(34px,4vw,50px)] mb-4.5">
                  {p.title}
                </h3>
                <p className="max-w-[480px] mb-7 text-[16px]">{p.text}</p>
                <Cta href={p.cta.href} label={p.cta.label} />
                <ul className="list-none mt-8.5 mb-6.5 max-w-[520px]">
                  {p.items.map((it) => (
                    <li key={it} className={CHECK} style={CHECK_STYLE}>
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="py-4 px-5 border border-gh-alert-border bg-gh-alert text-gh-alert-text rounded-[8px] max-w-[520px] text-[15px]">
                  Need something outside store hours? Call{" "}
                  <a href="tel:+15550192834" className="underline">
                    +1 (555) 019-2834
                  </a>
                  .
                </div>
              </div>
              <div
                data-reveal=""
                style={delay(p.dImg)}
                className={`rounded-[14px] overflow-hidden relative bg-[#14181f] min-h-0 aspect-[4/3] w-full min-[900px]:px-8 min-[900px]:min-h-[560px] min-[900px]:aspect-auto min-[900px]:w-auto ${REVEAL} group/pic`}
              >
                <img
                  src={p.img}
                  alt={p.alt}
                  loading="lazy"
                  className={`inset-0 absolute w-full h-full object-cover [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] group-hover/pic:[transform:scale(1.03)] ${p.pos}`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
