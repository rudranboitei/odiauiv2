/**
 * Theme-matched GIF preview for blocks that are too large to render live in the docs frame.
 * Both images use `display: none` via the dark variant, so the active one is picked by the
 * site theme (class-based) without a hydration flash or client component.
 */
export function PreviewMedia({ light, dark, alt }: { light: string; dark: string; alt: string }) {
  return (
    <div className="w-full overflow-hidden rounded-xl border shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light} alt={alt} width={900} height={570} className="block h-auto w-full dark:hidden" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dark} alt="" aria-hidden width={900} height={570} className="hidden h-auto w-full dark:block" />
    </div>
  );
}
