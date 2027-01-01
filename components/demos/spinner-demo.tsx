import { Spinner, spinnerVariants } from "@/registry/odiaui/components/spinner";

const LABELS = ["Saving", "Loading", "Syncing", "Uploading", "Sending", "Checking", "Building", "Connecting"];

export function SpinnerDemo() {
  return (
    <div className="grid w-full max-w-sm grid-cols-2 gap-3">
      {spinnerVariants.map((variant, i) => (
        <button
          key={variant}
          type="button"
          className={`inline-flex h-11 min-w-0 items-center justify-center gap-2.5 rounded-full px-4 text-sm font-medium ${
            i % 4 === 0 || i % 4 === 3 ? "bg-fg text-bg" : "border border-line-strong text-fg"
          }`}
        >
          <Spinner variant={variant} size={18} />
          <span className="truncate">{LABELS[i]}</span>
        </button>
      ))}
    </div>
  );
}
