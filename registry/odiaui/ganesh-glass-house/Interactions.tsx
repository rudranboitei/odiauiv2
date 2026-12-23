"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const WHATSAPP = "919937188441";
const EASE = "cubic-bezier(.22,.61,.36,1)";

/**
 * Behaviour only — all styling is Tailwind classes in the markup.
 * State is exposed through attributes (data-on, data-open, data-vis, aria-selected)
 * which the Tailwind variants (data-[on]:, group-data-[open]/…, aria-selected:) react to.
 * Uses event delegation, so it keeps working after client-side navigation.
 */
export default function Interactions() {
  const pathname = usePathname();

  // ---- delegated listeners + scroll progress bar (once) ----
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animations = new WeakMap<HTMLDetailsElement, Animation | null>();

    const bar = document.createElement("div");
    bar.className =
      "fixed top-0 left-0 h-[3px] w-full origin-left pointer-events-none z-60 bg-[linear-gradient(90deg,var(--color-gh-brand),#4fd0ff)] [transform:scaleX(0)] motion-reduce:hidden";
    document.body.appendChild(bar);
    const progress = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`;
    };
    progress();
    window.addEventListener("scroll", progress, { passive: true });
    window.addEventListener("resize", progress);

    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;

      // service tabs
      const tab = t.closest<HTMLButtonElement>("button[data-t]");
      if (tab) {
        const i = Number(tab.dataset.t);
        const section = tab.closest("section")!;
        tab.parentElement!.querySelectorAll("button[data-t]").forEach((b, j) => b.setAttribute("aria-selected", String(j === i)));
        section.querySelectorAll("[data-pn]").forEach((p, j) => p.toggleAttribute("data-on", j === i));
        return;
      }

      // product / gallery filters
      const flt = t.closest<HTMLButtonElement>("button[data-f]");
      if (flt) {
        const f = flt.dataset.f;
        flt.parentElement!.querySelectorAll("button[data-f]").forEach((b) => b.setAttribute("aria-selected", String(b === flt)));
        document.querySelectorAll<HTMLElement>("[data-c]").forEach((el) => {
          el.hidden = f !== "all" && !(el.dataset.c ?? "").split(" ").includes(f ?? "");
        });
        return;
      }

      // who we serve
      const sv = t.closest<HTMLElement>("[data-s]");
      if (sv) {
        sv.parentElement!.querySelectorAll("[data-s]").forEach((x) => x.toggleAttribute("data-on", x === sv));
        const img = document.querySelector<HTMLImageElement>("#si img");
        if (img && sv.dataset.img) {
          img.src = sv.dataset.img.startsWith("/") ? sv.dataset.img : `/${sv.dataset.img}`;
          img.style.objectPosition = sv.dataset.pos || "50% 50%";
        }
        return;
      }

      // smooth accordion
      const summary = t.closest("summary");
      if (summary) {
        const d = summary.parentElement as HTMLDetailsElement;
        e.preventDefault();
        const dur = reduce ? 0 : 650;
        const start = d.offsetHeight;
        const opening = !d.hasAttribute("data-open");
        animations.get(d)?.cancel();
        d.style.overflow = "hidden";
        let end: number;
        if (opening) {
          d.open = true;
          d.setAttribute("data-open", "");
          end = d.offsetHeight;
        } else {
          d.removeAttribute("data-open");
          d.open = false;
          end = d.offsetHeight;
          d.open = true;
        }
        const an = d.animate({ height: [`${start}px`, `${end}px`] }, { duration: dur, easing: EASE });
        animations.set(d, an);
        const done = () => {
          animations.set(d, null);
          if (!opening) d.open = false;
          d.style.overflow = "";
        };
        an.onfinish = done;
        an.oncancel = done;
      }
    };

    // quote form -> WhatsApp
    const onSubmit = (e: SubmitEvent) => {
      const form = (e.target as HTMLElement).closest<HTMLFormElement>("form");
      if (!form) return;
      e.preventDefault();
      const d = new FormData(form);
      const msg =
        "Hello Ganesh Glass House, I need a quote.\nName: " + d.get("n") + "\nPhone: " + d.get("p") + "\nNeed: " + d.get("s") + (d.get("m") ? "\nDetails: " + d.get("m") : "");
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    };

    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
      window.removeEventListener("scroll", progress);
      window.removeEventListener("resize", progress);
      bar.remove();
    };
  }, []);

  // ---- reveal on scroll (re-run for every page) ----
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-vis", "");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
