import type { Metadata } from "next";
import { ContactForm } from "@/components/fintech/contact-form";
import { SplitText } from "@/components/motion/split-text";
import { TLink } from "@/components/motion/page-transition";

export const metadata: Metadata = { title: "Contact" };

const CHANNELS = [
  { t: "Sales", d: "Plans, volume pricing and demos.", v: "sales@dunepay.example" },
  { t: "Support", d: "Replies within a working day. In-app chat is faster.", v: "support@dunepay.example" },
  { t: "Developers", d: "API keys, webhooks and integration help.", v: "developers@dunepay.example" },
];

export default function ContactPage() {
  return (
    <section className="px-3 pb-20 pt-3 sm:px-4">
      <div className="mx-auto grid max-w-[1400px] gap-14 rounded-[36px] bg-[#f4f4f4] px-5 pb-12 pt-32 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:pb-16 lg:pt-44">
        <div>
          <SplitText as="h1" trigger="load" delay={0.5} className="max-w-[12ch] text-[48px] leading-[1.06] sm:text-[60px] lg:text-[70px] lg:leading-[74px]">
            Get in touch with us
          </SplitText>
          <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-neutral-600">Questions about pricing, a payment that looks stuck, or how to wire up the API. Write to us and we will get back within one working day.</p>

          <ul className="mt-10 divide-y divide-black/[0.08] border-y border-black/[0.08]">
            {CHANNELS.map((c) => (
              <li key={c.t} className="py-5">
                <h2 className="font-display text-lg font-[350] tracking-[-0.01em]">{c.t}</h2>
                <p className="mt-1 text-[15px] text-neutral-600">{c.d}</p>
                <a href={`mailto:${c.v}`} className="mt-1.5 inline-block text-[15px] font-semibold text-[#27401f] underline-offset-4 hover:underline">{c.v}</a>
              </li>
            ))}
          </ul>

          <div className="mt-8 text-[15px] leading-relaxed text-neutral-600">
            <p className="font-semibold text-neutral-950">Dunepay Technologies</p>
            <p>Infocity Road, Chandrasekharpur<br />Bhubaneswar, Odisha 751024</p>
            <p className="mt-3">Monday to Saturday, 9 am to 7 pm IST</p>
            <p className="mt-3">Looking for quick answers? <TLink href="/pricing#faq" className="font-semibold text-[#27401f] underline underline-offset-4">Read the FAQ</TLink>.</p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
