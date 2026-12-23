/* eslint-disable @next/next/no-img-element */
import { getAsset } from "@/lib/assets";
import { Cta, EYEBROW_DOT, FRAME, REVEAL, delay } from "./styles";

const PRODUCTS = [
  {
    c: "glass",
    img: getAsset("templates/ganesh-glass-house/images/product-glass-sheets.svg"),
    title: "Glass Sheets",
    tag: "Glass",
    text: "Sheets for windows, tables, frames and general use. Ask us about sizes and thickness.",
    pos: "object-[50%_50%]!",
    d: 0,
  },
  {
    c: "bath",
    img: getAsset("templates/ganesh-glass-house/images/product-led-mirrors.svg"),
    title: "LED Mirrors",
    tag: "Bathroom",
    text: "Backlit wall and bathroom mirrors. Tell us the size you need.",
    pos: "object-[50%_40%]!",
    d: 90,
  },
  {
    c: "glass",
    img: getAsset("templates/ganesh-glass-house/images/product-partitions.svg"),
    title: "Glass Partitions",
    tag: "Glass",
    text: "Glass partitions for offices, shops and homes.",
    pos: "object-[50%_50%]!",
    d: 180,
  },
  {
    c: "glass",
    img: getAsset("templates/ganesh-glass-house/images/product-balcony-glass.svg"),
    title: "Balcony Glass",
    tag: "Glass",
    text: "Glass railings for balconies, stairs and terraces.",
    pos: "object-[50%_50%]!",
    d: 270,
  },
];

const waLink = (title: string) =>
  `https://wa.me/919937188441?text=${encodeURIComponent(`Hello, I want a quote for ${title}`)}`;

export default function Products() {
  return (
    <section id="products" className="py-18 min-[900px]:py-25">
      <div className={FRAME}>
        <div className="px-3.5 gap-2 relative z-1 grid min-[900px]:px-0 min-[900px]:gap-0 min-[900px]:grid-cols-[1fr_3fr]">
          <div
            data-reveal=""
            style={delay(210)}
            className={`gap-2.5 flex items-center text-[14px] mb-2 min-[900px]:px-8 min-[900px]:mb-0 min-[900px]:mt-1.5 ${REVEAL} ${EYEBROW_DOT}`}
          >
            What we supply
          </div>
          <p
            data-reveal=""
            style={delay(70)}
            className={`text-[length:clamp(28px,4.4vw,56px)] font-medium tracking-[-.04em] leading-[1.1] max-w-[1100px] min-[900px]:px-8 ${REVEAL}`}
          >
            Glass for every corner of your home or shop.
          </p>
        </div>

        <div className="px-3.5 relative z-1 grid gap-y-8.5 gap-x-4 grid-cols-[1fr] min-[900px]:px-0 min-[900px]:gap-y-12 min-[900px]:gap-x-0 min-[900px]:grid-cols-[repeat(4,1fr)] min-[700px]:grid-cols-[1fr_1fr] mt-14!">
          {PRODUCTS.map((p, i) => (
            <article
              key={p.title}
              data-c={p.c}
              data-reveal=""
              style={p.d ? delay(p.d) : undefined}
              className={`gap-4 flex flex-col min-w-0 min-[900px]:px-8 ${REVEAL} group/pc`}
            >
              <div className="rounded-[14px] overflow-hidden relative bg-[#14181f] min-h-0 aspect-[6/5] after:inset-0 after:content-[''] after:absolute after:bg-[image:linear-gradient(115deg,transparent_35%,rgba(255,255,255,.28)_50%,transparent_65%)] after:[transform:translateX(-120%)] after:[transition:transform_.9s] after:pointer-events-none group-hover/pc:after:[transform:translateX(120%)] group/pic">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className={`inset-0 absolute w-full h-full object-cover [transition:transform_.8s_cubic-bezier(.2,.7,.2,1)] group-hover/pc:[transform:scale(1.07)] group-hover/pic:[transform:scale(1.03)] group-hover/pc:group-hover/pic:[transform:scale(1.07)] ${p.pos}`}
                />
                <span className="py-[5px] px-[11px] absolute left-3 top-3 z-2 bg-[rgba(255,255,255,.92)] text-[#161616] text-[12.5px] rounded-full">
                  {p.tag}
                </span>
                <span className="py-[5px] px-2.5 absolute right-3 top-3 z-2 bg-[rgba(10,12,16,.55)] backdrop-blur-[6px] text-white text-[12.5px] font-medium rounded-full">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <h4 className="font-medium tracking-[-.035em] leading-[1.05] text-[24px]">{p.title}</h4>
                <p className="text-gh-mut text-[15px] leading-[1.45] mt-1.5">{p.text}</p>
              </div>
              <a
                href={waLink(p.title)}
                target="_blank"
                rel="noopener"
                className="border-t border-t-gh-line mt-auto flex items-center justify-between pt-3.5 text-[15px] font-medium group/q"
              >
                Ask for a quote{" "}
                <i className="w-8.5 h-8.5 rounded-[50%] bg-gh-btn text-gh-onbtn grid items-center justify-items-center [transition:transform_.25s] group-hover/q:[transform:rotate(-45deg)]">
                  <svg
                    viewBox="0 0 24 24"
                    className="inline [vertical-align:baseline] w-[15px] h-[15px] stroke-current fill-none stroke-[2] [stroke-linecap:round] [stroke-linejoin:round]"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </i>
              </a>
            </article>
          ))}
        </div>

        <div data-reveal="" className={`px-3.5 relative z-1 mt-10 min-[900px]:px-8 ${REVEAL}`}>
          <Cta href="/products" label="See all products" />
        </div>
      </div>
    </section>
  );
}
