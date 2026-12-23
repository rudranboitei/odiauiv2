/* eslint-disable @next/next/no-img-element */
import { getAsset } from "@/lib/assets";
import { Cta } from "./styles";

export default function ContactCta() {
  return (
    <section
      id="contact"
      className="pt-37.5 pb-17.5 relative text-white bg-[image:linear-gradient(160deg,#16314a,#0b0d12_72%)] overflow-hidden after:inset-0 after:content-[''] after:absolute after:bg-[image:linear-gradient(90deg,rgba(8,10,14,.88),rgba(8,10,14,.45)_60%,rgba(8,10,14,.2)),linear-gradient(115deg,transparent_0_58%,rgba(255,255,255,.07)_58%_58.15%,transparent_58.15%_78%,rgba(255,255,255,.05)_78%_78.15%,transparent_78.15%)]"
    >
      <img
        src={getAsset("templates/ganesh-glass-house/images/glass-workshop.svg")}
        alt=""
        loading="lazy"
        className="inset-0 absolute w-full h-full object-cover [filter:saturate(.7)_contrast(1.05)] animate-gh-kb-2"
      />
      <div className="px-[var(--pad)] mx-auto relative max-w-[1824px] z-2">
        <h2 className="font-medium tracking-[-.05em] leading-[1.05] text-[length:clamp(42px,7vw,88px)] max-w-[820px] mb-7.5 pl-3 ml-3.5 min-[900px]:ml-8">
          Whatever you need in glass, we can supply it.
        </h2>
        <Cta href="/contact#quote" label="Get a free quote" light className="ml-3.5 min-[900px]:ml-8" />
      </div>
    </section>
  );
}
