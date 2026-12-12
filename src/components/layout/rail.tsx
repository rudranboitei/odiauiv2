import { cn } from "@/lib/utils";

/** Centered content rail with 1px side borders running the full height. */
export function Rail({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("mx-auto w-full max-w-[1104px] border-x", className)} {...props}>
      {children}
    </div>
  );
}
