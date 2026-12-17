import type { ReactNode } from "react";

const Svg = ({ children, c = "#111" }: { children: ReactNode; c?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className="size-[22px] fill-none" stroke={c} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const actions: { label: string; icon: ReactNode }[] = [
  { label: "Top Up", icon: <Svg><path d="M12 5v14M5 12h14" /></Svg> },
  { label: "Freeze", icon: <Svg c="#0a84ff"><path d="M12 2v20M4 7l16 10M20 7L4 17" /></Svg> },
  { label: "Hide", icon: <Svg><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></Svg> },
  { label: "Settings", icon: <Svg><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></Svg> },
];

const circle = "grid size-[42px] place-items-center rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.08)]";

export function PhoneMockup({ holder = "RIYA MOHANTY", brand = "Dunepay" }: { holder?: string; brand?: string }) {
  return (
    <div className="relative h-[780px] w-[380px] overflow-hidden rounded-[60px] border-[11px] border-neutral-950 bg-[#f6f6f8] text-left shadow-[0_0_0_2px_#3a3a3a,0_30px_70px_rgb(0_0_0/0.25)]">
      <div className="absolute left-1/2 top-2.5 z-10 h-[30px] w-[104px] -translate-x-1/2 rounded-full bg-black" />

      {/* status bar */}
      <div className="flex h-[50px] items-center justify-between px-7 pt-4 text-[15px] font-semibold">
        <span>19:27</span>
        <span className="flex items-center gap-1.5">
          <svg aria-hidden viewBox="0 0 18 12" className="h-3 w-[18px] fill-black"><rect y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2.5" width="3" height="9.5" rx="1" /><rect x="15" width="3" height="12" rx="1" /></svg>
          <svg aria-hidden viewBox="0 0 17 12" className="h-3 w-[17px] fill-none stroke-black" strokeWidth={2} strokeLinecap="round"><path d="M1.5 4.5a10 10 0 0114 0M4 7.2a6.5 6.5 0 019 0" /><circle cx="8.5" cy="10" r="1" className="fill-black" /></svg>
          <svg aria-hidden viewBox="0 0 26 13" className="h-[13px] w-[26px]"><rect x=".5" y=".5" width="22" height="12" rx="3.5" fill="none" stroke="#0006" /><rect x="2" y="2" width="19" height="9" rx="2" /><rect x="24" y="4.5" width="2" height="4" rx="1" fill="#0006" /></svg>
        </span>
      </div>

      <div className="px-4 pt-2.5">
        {/* nav row */}
        <div className="mb-4 mt-3 flex items-center justify-between text-[17px] font-semibold">
          <span className={circle}><Svg><path d="M19 12H5M11 6l-6 6 6 6" /></Svg></span>
          Total Spendings
          <span className={circle}><svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-neutral-950"><circle cx="12" cy="5" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="12" cy="19" r="1.8" /></svg></span>
        </div>

        {/* card */}
        <div className="relative h-[196px] overflow-hidden rounded-[22px] bg-[radial-gradient(120%_90%_at_85%_0,#b4cc82_0,transparent_55%),linear-gradient(135deg,#27401f,#4f7036_60%,#7d9a4f)] p-[18px] text-white shadow-[0_14px_28px_rgb(47_74_42/0.35)]">
          <div className="text-2xl font-semibold tracking-tight">{brand}</div>
          <div className="absolute right-[18px] top-[18px] h-[26px] w-9 rounded-md bg-linear-to-br from-[#f3d9a4] to-[#c9a15c]" />
          <div className="mt-9 text-[15px] tracking-[0.14em]">•••• •••• •••• 4821</div>
          <div className="absolute bottom-4 left-[18px] text-[9px] tracking-[0.12em] text-white/85">
            CARD HOLDER<b className="mt-0.5 block text-[13px] font-semibold text-white">{holder}</b>
          </div>
          <svg aria-hidden viewBox="0 0 24 24" className="absolute bottom-4 right-[18px] size-[26px] fill-none stroke-white" strokeWidth={2} strokeLinecap="round"><path d="M8 8a6 6 0 010 8M12 5a10 10 0 010 14M16 2a14 14 0 010 20" /></svg>
        </div>

        {/* actions */}
        <div className="my-4 grid grid-cols-4 text-center text-xs text-neutral-700">
          {actions.map((a) => (
            <div key={a.label}>
              <span className="mx-auto mb-1.5 grid size-14 place-items-center rounded-[18px] bg-white shadow-[0_1px_3px_rgb(0_0_0/0.08)]">{a.icon}</span>
              {a.label}
            </div>
          ))}
        </div>

        {/* activity */}
        <div className="mb-2.5 mt-1.5 flex justify-between px-0.5 text-base font-semibold">Recent activity<span className="text-[13px] font-medium text-[#0a84ff]">See all</span></div>
        {[
          { t: "Salary credit", s: "Orbitly Pvt Ltd", a: "+₹48,000", up: true },
          { t: "Cafe Mocha", s: "Today, 13:20", a: "−₹320", up: false },
        ].map((r) => (
          <div key={r.t} className="mb-2 flex items-center gap-3 rounded-2xl bg-white p-3 text-sm">
            <span className={`grid size-[38px] place-items-center rounded-xl ${r.up ? "bg-emerald-100" : "bg-red-100"}`}>
              <svg aria-hidden viewBox="0 0 24 24" className={`size-[18px] fill-none ${r.up ? "stroke-emerald-700" : "stroke-red-600"}`} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <path d={r.up ? "M12 4v16M6 14l6 6 6-6" : "M12 20V4M6 10l6-6 6 6"} />
              </svg>
            </span>
            <div className="flex-1 leading-tight">{r.t}<small className="block text-xs text-neutral-500">{r.s}</small></div>
            <b className={r.up ? "text-emerald-700" : ""}>{r.a}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
