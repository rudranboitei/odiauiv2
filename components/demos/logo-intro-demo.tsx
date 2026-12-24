"use client";

import { useEffect, useState } from "react";
import { LogoIntro } from "@/registry/odiaui/components/logo-intro";
import { ScaledStagePreview } from "./scaled-stage-preview";

const backdrop = (
  <div className="size-full bg-[radial-gradient(ellipse_at_top,#334155,#020617_65%)]" />
);

export function LogoIntroFullPreview() {
  return (
    <LogoIntro
      wordmark="OdiaUI"
      background={
        <div className="size-full bg-[radial-gradient(ellipse_at_top,#334155,#020617_65%)]" />
      }
    >
      {(open) => (
        <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-10 text-center">
          <h2 className="text-5xl font-semibold tracking-tight text-white">
            Make the first second count.
          </h2>
          <p
            className={`text-white/70 transition-opacity duration-700 ${
              open ? "opacity-100" : "opacity-0"
            }`}
          >
            Your page opens here.
          </p>
        </div>
      )}
    </LogoIntro>
  );
}

export function LogoIntroDemo() {
  const [run, setRun] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setRun((r) => r + 1), 6500);
    return () => clearInterval(id);
  }, []);
  return (
    <ScaledStagePreview>
      <LogoIntro key={run} wordmark="OdiaUI" background={backdrop}>
        {(open) => (
          <div className="flex min-h-[720px] flex-col items-center justify-center gap-5 p-10 text-center">
            <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
              Component
            </span>
            <h2 className="max-w-2xl text-balance text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Make the first second count.
            </h2>
            <p className="max-w-md text-base text-white/70">
              A logo intro that unmasks your mark and opens the frame into your page.
            </p>
            <a
              href="#components"
              className={`mt-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-all duration-700 ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              Explore components
            </a>
          </div>
        )}
      </LogoIntro>
    </ScaledStagePreview>
  );
}
