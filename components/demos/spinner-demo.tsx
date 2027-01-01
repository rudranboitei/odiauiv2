import { Spinner, spinnerVariants } from "@/registry/odiaui/components/spinner";

export function SpinnerDemo() {
  return (
    <div className="grid w-full max-w-md grid-cols-4 gap-3">
      {spinnerVariants.map((variant) => (
        <div
          key={variant}
          className="flex flex-col items-center gap-2.5 rounded-xl border border-line bg-surface/60 px-3 py-4"
        >
          <Spinner variant={variant} size={28} />
          <span className="font-mono text-[11px] text-muted-foreground">{variant}</span>
        </div>
      ))}
    </div>
  );
}
