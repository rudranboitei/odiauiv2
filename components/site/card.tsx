export function Card({
  children,
  className = "p-5 sm:p-6",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article className={`rounded-2xl border border-line bg-surface ${className}`}>
      {children}
    </article>
  );
}
