export function Card({
  children,
  className = "p-5 sm:p-6",
}: {
  href?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="relative mb-1.5 ml-1">
      <div
        aria-hidden
        className="bg-arch-hatch pointer-events-none absolute -bottom-[5px] -left-[5px] right-[5px] top-[5px] rounded-[10px] border border-line"
      />
      <article className={`relative z-[1] rounded-[10px] border border-line bg-surface ${className}`}>
        {children}
      </article>
    </div>
  );
}
