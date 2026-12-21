"use client";

import { useRef, useState } from "react";
import {
  EraserWrap,
  type EraserWrapHandle,
} from "@/registry/odiaui/components/eraser-wrap";

const action =
  "inline-flex h-8 items-center rounded-sm text-sm underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30 disabled:pointer-events-none disabled:opacity-35";

export function EraserWrapDemo() {
  const eraser = useRef<EraserWrapHandle>(null);
  const [done, setDone] = useState(false);

  return (
    <div className="w-full max-w-[600px] text-fg">
      <EraserWrap ref={eraser} onComplete={() => setDone(true)}>
        <p className="font-serif text-xl italic leading-none text-muted-foreground">
          A note to self
        </p>

        <h3 className="mt-4 text-[2.35rem] font-semibold leading-[1.04] tracking-[-0.045em] text-fg sm:text-[3.4rem]">
          Some things are
          <span className="block font-serif font-normal italic leading-[1.05] tracking-[-0.02em] text-muted-foreground">
            better left unwritten.
          </span>
        </h3>

        <p className="mt-6 max-w-[44ch] text-[15px] leading-[1.7] text-muted-foreground">
          I wrote the wrong thing. Drag the eraser across these words and they lift right off —
          crumbs, sound and all. Erase the lot or bring it back whenever you like.
        </p>

        <p className="mt-5 font-serif text-lg italic leading-normal text-muted-foreground">
          — me, five minutes ago
        </p>
      </EraserWrap>

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button
          type="button"
          disabled={done}
          onClick={() => eraser.current?.erase()}
          className={`${action} font-medium text-fg underline decoration-fg/35 hover:decoration-fg`}
        >
          Erase it all
        </button>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            eraser.current?.reset();
          }}
          className={`${action} text-muted-foreground underline decoration-line hover:text-fg hover:decoration-fg/50`}
        >
          Rewrite
        </button>
        <button
          type="button"
          onClick={() => eraser.current?.blowCrumbs()}
          className={`${action} text-muted-foreground underline decoration-line hover:text-fg hover:decoration-fg/50`}
        >
          Blow crumbs
        </button>

        <p className="font-serif text-base italic text-muted-foreground sm:ml-auto">
          {done ? "Clean slate." : "or drag across the words"}
        </p>
      </div>
    </div>
  );
}
