import { EYEBROW_DOT, FRAME, REVEAL_L, delay } from "./styles";

export default function About() {
  return (
    <section className="pt-24 pb-27.5">
      <div className={FRAME}>
        <div className="px-3.5 gap-2 relative z-1 grid min-[900px]:px-0 min-[900px]:gap-0 min-[900px]:grid-cols-[1fr_3fr]">
          <div
            data-reveal="l"
            className={`gap-2.5 flex items-center text-[14px] mb-2 min-[900px]:px-8 min-[900px]:mb-0 min-[900px]:mt-1.5 ${REVEAL_L} ${EYEBROW_DOT}`}
          >
            Who we are
          </div>
          <p
            data-reveal="l"
            style={delay(90)}
            className={`text-[length:clamp(26px,3.7vw,50px)] font-medium tracking-[-.04em] leading-[1.1] max-w-none min-[900px]:px-8 ${REVEAL_L}`}
          >
            Ganesh Glass House is a glass and building materials store located on 240 Market Street, Oakridge, New York.
          </p>
        </div>
      </div>
    </section>
  );
}
