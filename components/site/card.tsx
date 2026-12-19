"use client";
import { useRouter } from "next/navigation";

export function Card({ href, children }: { href: string; children: React.ReactNode }) {
  const router = useRouter();
  return (
    <article
      onClick={(e) => {
        // Buttons, links, form controls and popups inside the live preview keep working
        if (!(e.target as HTMLElement).closest("a, button, dialog, canvas, input, textarea, select, form")) router.push(href);
      }}
      className="cursor-pointer border-b border-line px-5 py-9 sm:px-9"
    >
      {children}
    </article>
  );
}
