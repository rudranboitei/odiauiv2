import { BIG, Eyebrow, FRAME, REVEAL, delay } from "./styles";

const STEPS = [
  { title: "Tell us what you need", text: "Call, WhatsApp or walk in with your requirement.", d: 0, pr: "pr-4" },
  { title: "Share the sizes", text: "Send measurements or a photo so we understand the job.", d: 90, pr: "pr-3" },
  { title: "Get your quote", text: "We confirm availability and the price before you decide.", d: 180, pr: "pr-4" },
  { title: "Collect your order", text: "Pick up from our Oakridge store, or ask us about other options.", d: 270, pr: "pr-3" },
];

export default function HowItWorks() {
  return (
    <section className="py-18 min-[900px]:py-25 pt-0!">
      <div className={FRAME}>
        <Eyebrow d={70} className="px-3.5 relative z-1 mb-6.5 min-[900px]:px-8">
          How it works
        </Eyebrow>
        <p
          style={delay(210)}
          data-reveal=""
          className={`px-3.5 relative z-1 ${BIG} min-[900px]:px-8 ${REVEAL} mb-2.5!`}
        >
          From first call to supply in four steps.
        </p>

        <div className="px-3.5 relative z-1 grid grid-cols-[1fr_1fr] [counter-reset:s] min-[900px]:px-0 min-[900px]:grid-cols-[repeat(4,1fr)] mt-11!">
          {STEPS.map((s) => (
            <div
              key={s.title}
              data-reveal=""
              style={s.d ? delay(s.d) : undefined}
              className={`pt-6.5 ${s.pr} pb-10 pl-3.5 [transition:background_.3s] min-[900px]:px-8 ${REVEAL} hover:bg-[color-mix(in_srgb,var(--color-gh-brand)_5%,transparent)] before:[counter-increment:s] before:content-['0'_counter(s)] before:block before:text-gh-brand before:font-medium before:text-[14px] before:mb-3.5 group-[.js]/html:before:[transition:transform_.6s_cubic-bezier(.2,.7,.2,1)] group-[.js]/html:data-[vis]:before:animate-gh-flt-1 group-[.js]/html:data-[vis]:motion-reduce:before:animate-none!`}
            >
              <h4 className="font-medium tracking-[-.03em] leading-[1.05] text-[21px] mb-2">{s.title}</h4>
              <p className="text-gh-mut text-[15px] max-w-[300px]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
