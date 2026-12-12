import { cn } from "@/lib/utils";
import { Joint } from "./joint";

/**
 * A full-bleed horizontal divider that crosses the rail, with "+" joints
 * where it meets the left and right rail borders.
 */
export function Section({
  className, children, joints = true, last = false, ...props
}: React.ComponentProps<"section"> & { joints?: boolean; last?: boolean }) {
  return (
    <section className="relative border-t" {...props}>
      <div className="mx-auto w-full max-w-[1104px] border-x">
        <div className={cn("relative", className)}>{children}</div>
      </div>
      {joints && (
        <div className="pointer-events-none absolute inset-x-0 top-0">
          <div className="relative mx-auto h-0 w-full max-w-[1104px]">
            <Joint className="top-0 -left-[6.5px] -translate-y-1/2" />
            <Joint className="top-0 -right-[6.5px] -translate-y-1/2" />
          </div>
        </div>
      )}
      {joints && last && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0">
          <div className="relative mx-auto h-0 w-full max-w-[1104px]">
            <Joint className="bottom-0 -left-[6.5px] translate-y-1/2" />
            <Joint className="bottom-0 -right-[6.5px] translate-y-1/2" />
          </div>
        </div>
      )}
    </section>
  );
}

export function Eyebrow({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase", className)} {...props} />;
}
