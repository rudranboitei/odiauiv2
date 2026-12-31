"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const PHONE = "+1 (555) 019-2834";
const PHONE_HREF = "tel:+15550192834";
const WHATSAPP = "https://wa.me/15550192834";

const NAV = [
  { href: "/#services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** House-outline mark, same as the logo on the shop wall. Uses currentColor. */
function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={`fill-none stroke-current ${className}`}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 25 24 7l20 18" />
      <path d="M35 14.5V9h4.5v10" />
      <path d="M16 43V30l8-7 8 7v13" />
      <path d="M21 43V35h6v8" />
    </svg>
  );
}

const Arrow = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={`fill-none stroke-current ${className}`}
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, show: false });

  const headerRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href);
  const activeIdx = NAV.findIndex((n) => isActive(n.href));
  const lit = hover ?? (activeIdx >= 0 ? activeIdx : null);

  // close the menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // leaving mobile width while the menu is open would leave the page locked
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = () => mq.matches && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // sliding highlight behind the desktop nav links
  useEffect(() => {
    const measure = () => {
      const el = lit === null ? null : linkRefs.current[lit];
      if (!el) return setPill((p) => ({ ...p, show: false }));
      setPill({ left: el.offsetLeft, width: el.offsetWidth, show: true });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [lit]);

  // mobile bar: transparent on the hero, frosted after scrolling, dark text over the open menu
  const mobileDark = scrolled || open;
  const mobileFrosted = scrolled && !open;

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 w-full text-white">
      {/* ───────── bar ───────── */}
      <div
        className={`relative z-10 [transition:background_.3s,box-shadow_.3s,color_.3s] ${mobileDark ? "max-[900px]:text-gh-ink" : ""
          } ${mobileFrosted
            ? "max-[900px]:bg-gh-page/90 max-[900px]:shadow-[0_1px_0_var(--color-gh-line)] max-[900px]:backdrop-blur-xl"
            : ""
          }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1824px] items-center justify-between gap-3 px-4 min-[900px]:grid min-[900px]:h-24 min-[900px]:grid-cols-[1fr_auto_1fr] min-[900px]:px-12">
          {/* logo */}
          <Link
            href="/"
            aria-label="Ganesh Glass House, home"
            className="group flex min-w-0 items-center gap-2.5 min-[900px]:justify-self-start"
          >
            <span
              className={`grid h-11 w-11 flex-none place-items-center rounded-full [transition:background_.3s,color_.3s,box-shadow_.3s] ${scrolled ? "min-[900px]:bg-white min-[900px]:text-[#161616] min-[900px]:shadow-[0_6px_24px_rgba(0,0,0,.18)]" : ""
                }`}
            >
              <Logo
                className={`h-9 w-9 [transition:width_.3s,height_.3s,transform_.4s_cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-0.5 group-hover:scale-105 ${scrolled ? "min-[900px]:h-6 min-[900px]:w-6" : "min-[900px]:h-10 min-[900px]:w-10"
                  }`}
              />
            </span>
            <span
              className={`overflow-hidden whitespace-nowrap leading-none [transition:max-width_.3s,opacity_.25s] ${scrolled ? "min-[900px]:max-w-0 min-[900px]:opacity-0" : "min-[900px]:max-w-[200px]"
                }`}
            >
              <b className="block text-[19px] font-semibold tracking-[-.03em] min-[900px]:text-[22px]">Ganesh</b>
              <span className="mt-0.5 block text-[15px] font-medium tracking-[-.01em] opacity-90 min-[900px]:text-[17px]">
                Glass House
              </span>
            </span>
          </Link>

          {/* desktop nav: glass pill with a sliding highlight */}
          <nav
            aria-label="Main"
            onMouseLeave={() => setHover(null)}
            className="relative hidden items-center rounded-full bg-white/85 p-1.5 shadow-[0_10px_40px_rgba(0,0,0,.2)] ring-1 ring-black/5 backdrop-blur-xl min-[900px]:flex"
          >
            <span
              aria-hidden="true"
              style={{ left: pill.left, width: pill.width }}
              className={`absolute bottom-1.5 top-1.5 rounded-full bg-[#161616] shadow-[0_4px_14px_rgba(0,0,0,.25)] [transition:left_.35s_cubic-bezier(.2,.8,.2,1),width_.35s_cubic-bezier(.2,.8,.2,1),opacity_.2s] ${pill.show ? "opacity-100" : "opacity-0"
                }`}
            />
            {NAV.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                ref={(el) => {
                  linkRefs.current[i] = el;
                }}
                aria-current={isActive(n.href) ? "page" : undefined}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className={`relative z-10 rounded-full px-[18px] py-2.5 text-[15px] font-medium [transition:color_.25s] ${lit === i ? "text-white" : "text-[#161616]"
                  }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* right side */}
          <div className="flex flex-none items-center gap-3 min-[900px]:justify-self-end min-[900px]:gap-5">
            <a
              href={PHONE_HREF}
              className={`hidden items-center gap-2 whitespace-nowrap text-[15px] font-medium [transition:opacity_.25s] hover:opacity-80 min-[900px]:flex ${scrolled ? "min-[900px]:pointer-events-none min-[900px]:opacity-0" : ""
                }`}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-[18px] w-[18px] fill-none stroke-current"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
              </svg>
              {PHONE}
            </a>

            <Link
              href="/contact#quote"
              className="group/q hidden items-center gap-2.5 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-[15px] font-semibold text-[#161616] shadow-[0_10px_30px_rgba(0,0,0,.2)] ring-1 ring-black/5 [transition:transform_.25s,box-shadow_.25s] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(0,0,0,.28)] min-[900px]:inline-flex"
            >
              Get a quote
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#161616] text-white [transition:transform_.3s] group-hover/q:-rotate-45">
                <Arrow className="h-4 w-4" />
              </span>
            </Link>

            {/* hamburger (mobile) */}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`grid h-11 w-11 flex-none cursor-pointer place-content-center gap-[6px] rounded-full backdrop-blur-md min-[900px]:hidden [transition:background_.25s] ${mobileDark ? "bg-gh-seg" : "bg-white/20"
                }`}
            >
              <span
                className={`block h-[1.5px] w-5 rounded-full bg-current [transition:transform_.3s_cubic-bezier(.2,.8,.2,1)] ${open ? "translate-y-[3.75px] rotate-45" : ""
                  }`}
              />
              <span
                className={`block h-[1.5px] w-5 rounded-full bg-current [transition:transform_.3s_cubic-bezier(.2,.8,.2,1)] ${open ? "-translate-y-[3.75px] -rotate-45" : ""
                  }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* ───────── mobile menu: full-screen sheet ───────── */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`absolute inset-x-0 top-0 z-0 flex h-[100dvh] flex-col overflow-y-auto bg-gh-page px-5 pb-6 pt-24 text-gh-ink will-change-transform [transition:transform_.45s_cubic-bezier(.2,.8,.2,1),visibility_0s_linear_.45s] min-[900px]:hidden ${open ? "visible translate-y-0 [transition-delay:0s]" : "invisible -translate-y-full"
          }`}
      >
        <nav aria-label="Mobile">
          <ul className="border-t border-gh-line">
            {[{ href: "/", label: "Home" }, ...NAV].map((n, i) => {
              const active = isActive(n.href);
              return (
                <li
                  key={n.href}
                  style={{ transitionDelay: open ? `${140 + i * 50}ms` : "0ms" }}
                  className={`border-b border-gh-line [transition:opacity_.45s,transform_.45s_cubic-bezier(.2,.8,.2,1)] ${open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                    }`}
                >
                  <Link
                    href={n.href}
                    tabIndex={open ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="group flex items-center gap-4 py-[18px] active:opacity-60"
                  >
                    <span className="w-6 text-[13px] tabular-nums text-gh-mut">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={`flex-1 text-[34px] font-medium leading-none tracking-[-.045em] ${active ? "text-gh-ink" : "text-gh-ink/80"
                        }`}
                    >
                      {n.label}
                    </span>
                    {active ? (
                      <span className="h-2 w-2 rounded-full bg-gh-brand" />
                    ) : (
                      <Arrow className="h-5 w-5 -rotate-45 text-gh-mut [transition:transform_.25s] group-active:translate-x-0.5" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          style={{ transitionDelay: open ? "460ms" : "0ms" }}
          className={`mt-auto pt-8 [transition:opacity_.45s,transform_.45s_cubic-bezier(.2,.8,.2,1)] ${open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
        >
          <p className="mb-4 text-[14px] leading-[1.5] text-gh-mut">
            240 Market Street, Oakridge
            <br />
            Open every day, 9 AM – 8 PM
          </p>
          <Link
            href="/contact#quote"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-full bg-gh-btn py-1.5 pl-6 pr-1.5 text-[16px] font-semibold text-gh-onbtn active:opacity-80"
          >
            Get a free quote
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gh-onbtn text-gh-btn">
              <Arrow className="h-[18px] w-[18px]" />
            </span>
          </Link>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <a
              href={PHONE_HREF}
              tabIndex={open ? 0 : -1}
              className="rounded-full border border-gh-line py-3.5 text-center text-[15px] font-medium active:bg-gh-seg"
            >
              Call us
            </a>
            <a
              href={WHATSAPP}
              tabIndex={open ? 0 : -1}
              className="rounded-full border border-gh-line py-3.5 text-center text-[15px] font-medium active:bg-gh-seg"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
