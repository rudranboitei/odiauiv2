import { Eyebrow, FRAME, REVEAL, delay } from "./styles";

const FAQS = [
  { q: "What are your store hours?", a: "We are open every day, Monday to Sunday, from 9 AM to 8 PM.", d: 0 },
  { q: "Where is the store?", a: "240 Market Street, Oakridge, NY 10001.", d: 70 },
  {
    q: "How do I get a quote?",
    a: "Call or WhatsApp us with what you need and the sizes, or fill in the quote form on this site. It opens WhatsApp with your message ready to send.",
    d: 140,
  },
  {
    q: "Do you supply homes and businesses?",
    a: "Yes. We supply glass and building materials for homes, shops, offices and other commercial spaces.",
    d: 210,
  },
  { q: "Can I check availability before visiting?", a: "Yes. Call us on +1 (555) 019-2834 and we will tell you what is in stock.", d: 0 },
  { q: "Do you deliver?", a: "Call or WhatsApp us with your location and we will confirm what is possible.", d: 70 },
];

const SUMMARY =
  "gap-5 cursor-pointer text-[20px] font-medium tracking-[-.03em] list-none flex justify-between [&::-webkit-details-marker]:hidden after:content-['+'] after:text-gh-mut after:inline-block after:[transition:transform_.65s_cubic-bezier(.22,.61,.36,1),color_.4s] group-data-[open]/details:after:text-gh-ink group-data-[open]/details:after:[transform:rotate(45deg)]";

export default function Faq() {
  return (
    <section id="faq" className="py-18 min-[900px]:py-25">
      <div className={FRAME}>
        <Eyebrow d={70} className="px-3.5 relative z-1 mb-6.5 min-[900px]:px-8">
          FAQ
        </Eyebrow>
        <div className="px-3.5 gap-8.5 relative z-1 grid min-[900px]:px-0 min-[900px]:gap-0 min-[900px]:grid-cols-[1fr_1fr] min-[900px]:items-start">
          <h2
            data-reveal=""
            style={delay(140)}
            className={`font-medium tracking-[-.04em] leading-[1.1] text-[length:clamp(28px,4.4vw,56px)] max-w-[1100px] ${REVEAL} min-[900px]:px-8`}
          >
            Questions we hear often.
          </h2>
          <div data-reveal="" style={delay(70)} className={`${REVEAL} min-[900px]:px-8`}>
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                data-reveal=""
                style={f.d ? delay(f.d) : undefined}
                className={`py-5 ${i === 0 ? "border-t " : ""}border-b border-t-gh-line border-b-gh-line overflow-hidden ${REVEAL} group/details`}
              >
                <summary className={SUMMARY}>{f.q}</summary>
                <p className="text-gh-mut mt-3 max-w-[640px] text-[16px] group-[.js]/html:opacity-0 group-[.js]/html:[transform:translateY(-8px)] group-[.js]/html:[transition:opacity_.6s_ease,transform_.65s_cubic-bezier(.22,.61,.36,1)] group-data-[open]/details:group-[.js]/html:opacity-100 group-data-[open]/details:group-[.js]/html:transform-none">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
