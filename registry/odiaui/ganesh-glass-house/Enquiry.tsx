import { BIG, CtaInner, Eyebrow, FRAME, REVEAL, delay } from "./styles";

const FIELD =
  "py-3.5 px-4 border border-gh-line tracking-[normal] text-[16px] rounded-[10px] bg-gh-card text-gh-ink w-full";
const LABEL = "gap-1.5 text-[14px] text-gh-mut grid";
const SERVICES = [
  "Glass Sheets",
  "LED Mirrors",
  "Glass Partitions",
  "Balcony Glass",
  "Shower Enclosures",
  "Concrete Blocks",
  "Something else",
];

export default function Enquiry() {
  return (
    <section id="enquiry" className="py-18 min-[900px]:py-25 pt-5!">
      <div className={FRAME}>
        <Eyebrow d={140} className="px-3.5 relative z-1 mb-6.5 min-[900px]:px-8">
          Get a free quote
        </Eyebrow>
        <div className="px-3.5 gap-8.5 relative z-1 grid min-[900px]:px-0 min-[900px]:gap-0 min-[900px]:grid-cols-[1fr_1fr] min-[900px]:items-start">
          <div data-reveal="" style={delay(140)} className={`${REVEAL} min-[900px]:px-8`}>
            <h2 data-reveal="" style={delay(210)} className={`${BIG} ${REVEAL}`}>
              Tell us what you need.
            </h2>
            <p className="text-gh-mut! mt-4.5! mr-0! mb-7! ml-0!">
              Fill this in and we will open WhatsApp with your message ready to send.
            </p>
            <form data-reveal="" className={`gap-3.5 grid ${REVEAL}`}>
              <label className={LABEL}>
                Your name
                <input name="n" required autoComplete="name" className={FIELD} />
              </label>
              <label className={LABEL}>
                Phone number
                <input name="p" type="tel" required autoComplete="tel" className={FIELD} />
              </label>
              <label className={LABEL}>
                What do you need?
                <select name="s" className={FIELD}>
                  {SERVICES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label className={LABEL}>
                Size, quantity or other details
                <textarea name="m" className={`${FIELD} min-h-[110px] resize-y`}></textarea>
              </label>
              <button
                type="submit"
                className="gap-1.5 tracking-[normal] inline-flex items-center cursor-pointer text-inherit justify-self-start group/cta"
              >
                <CtaInner label="Send on WhatsApp" />
              </button>
            </form>
          </div>

          <div data-reveal="" style={delay(210)} className={`${REVEAL} min-[900px]:px-8`}>
            <div
              data-reveal=""
              className="border border-gh-line rounded-[14px] overflow-hidden min-h-[340px] [transition:box-shadow_.4s] group-[.js]/html:[transition:opacity_.8s_cubic-bezier(.2,.7,.2,1),transform_.8s_cubic-bezier(.2,.7,.2,1)] group-[.js]/html:opacity-0 group-[.js]/html:[transform:translateY(34px)] group-[.js]/html:[transition-delay:var(--d,0ms)] group-[.js]/html:motion-reduce:transition-none! group-[.js]/html:motion-reduce:opacity-100! group-[.js]/html:motion-reduce:transform-none! group-[.js]/html:data-[vis]:opacity-100 group-[.js]/html:data-[vis]:transform-none hover:shadow-[0_16px_40px_rgba(0,0,0,.12)]"
            >
              <iframe
                title="Ganesh Glass House on Google Maps"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Ganesh+Glass+House+Sahoo+Market+Kuakhia+Odisha+755009&output=embed"
                className="w-full h-full min-h-[340px] block"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
