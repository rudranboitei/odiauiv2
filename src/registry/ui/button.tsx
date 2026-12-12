import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight, Check, Loader2, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Pill button with a raised, near-black gradient primary and a flat soft-grey secondary.
 * Colours come from the standard shadcn tokens, so it follows light and dark themes.
 * Pass `arrow` to slide an arrow in on hover, and `shape="rounded"` for a softer
 * rectangle instead of a pill.
 *
 * Async feedback: if `onClick` returns a promise, the button shows a spinner while it runs,
 * then a check (resolved) or a cross (rejected), then returns to normal.
 *
 *   <Button successText="Saved" onClick={async () => { await save(); }}>Save</Button>
 */
const buttonVariants = cva(
  [
    "group/button relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap font-semibold tracking-[-0.01em] outline-none touch-manipulation",
    "transition-[background-color,border-color,color,box-shadow,filter,opacity] duration-200 ease-out",
    "focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45",
    // A button that is busy keeps its full colour instead of looking disabled.
    "disabled:data-[status=loading]:opacity-100",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        // Black outline, light-to-dark gradient, a faint inner highlight and a soft drop shadow.
        // The gradient is mixed from --primary, so it follows your theme colour.
        default: [
          "border border-black text-primary-foreground",
          "bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--primary)_83%,white),var(--primary))]",
          "shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07),inset_0_1px_0_0_rgb(255_255_255/0.12),0_1px_2px_rgb(0_0_0/0.18),0_2px_5px_-1px_rgb(0_0_0/0.1)]",
          "hover:brightness-[1.12]",
          // In dark mode --primary is light, so the button becomes a light raised pill.
          "dark:border-[color-mix(in_oklab,var(--primary)_70%,black)]",
          "dark:bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--primary)_65%,white),var(--primary))]",
          "dark:shadow-[inset_0_1px_0_0_rgb(255_255_255/0.5),0_1px_2px_rgb(0_0_0/0.4)]",
          "dark:hover:brightness-[0.94]",
        ],
        // Flat light grey with a barely-there inner edge.
        secondary: [
          "bg-[color-mix(in_oklab,var(--secondary)_97%,var(--foreground))] text-secondary-foreground",
          "shadow-[inset_0_0_0_1px_rgb(255_255_255/0.5)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.05)]",
          "hover:bg-[color-mix(in_oklab,var(--secondary)_92%,var(--foreground))]",
        ],
        outline: [
          "border border-border bg-background text-foreground",
          "shadow-[0_1px_2px_rgb(0_0_0/0.05)]",
          "hover:bg-accent hover:text-accent-foreground",
        ],
        soft: "bg-primary/8 text-foreground hover:bg-primary/12",
        ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
        destructive: [
          "border border-destructive text-white",
          "bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--destructive)_83%,white),var(--destructive))]",
          "shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1),inset_0_1px_0_0_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.18),0_2px_5px_-1px_rgb(0_0_0/0.1)]",
          "hover:brightness-110",
        ],
        link: "text-foreground underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        default: "h-11 px-5 text-[15px]",
        lg: "h-12 px-7 text-base",
        "icon-sm": "size-9",
        icon: "size-11",
        "icon-lg": "size-12",
      },
      // Declared last so it wins over any radius set elsewhere.
      shape: {
        pill: "rounded-full",
        rounded: "rounded-xl",
      },
    },
    compoundVariants: [
      { variant: "link", className: "h-auto rounded-sm px-0 font-medium" },
    ],
    defaultVariants: { variant: "default", size: "default", shape: "pill" },
  },
);

type ButtonStatus = "idle" | "loading" | "success" | "error";

type ButtonOwnProps = VariantProps<typeof buttonVariants> & {
  /** Shows a spinner, disables the button and sets aria-busy. Same as `status="loading"`. */
  loading?: boolean;
  /**
   * Set this yourself to control the state (for example from a form library).
   * Leave it out and the button tracks the promise returned by `onClick` on its own.
   */
  status?: ButtonStatus;
  /** Text shown while loading. Defaults to the normal label. */
  loadingText?: React.ReactNode;
  /** Text shown after success, next to a check. Defaults to the normal label. */
  successText?: React.ReactNode;
  /** Text shown after an error, next to a cross. Defaults to the normal label. */
  errorText?: React.ReactNode;
  /** How long success and error stay visible before the button resets, in ms. Default 2000. */
  resetAfter?: number;
  /** Slides an arrow in from the right on hover or keyboard focus. */
  arrow?: boolean;
};

type ButtonAsButton = ButtonOwnProps & React.ComponentProps<"button"> & { href?: undefined };
type ButtonAsLink = ButtonOwnProps & Omit<React.ComponentProps<"a">, "href"> & { href: string };
type ButtonProps = ButtonAsButton | ButtonAsLink;

/** The arrow takes no room until hover, then grows from the right and opens the button up. */
function HoverArrow() {
  return (
    <span
      aria-hidden
      className={cn(
        "-ml-1.5 inline-flex w-0 overflow-hidden opacity-0",
        "transition-[width,margin,opacity] duration-200 ease-out",
        "group-hover/button:ml-0 group-hover/button:w-4 group-hover/button:opacity-100",
        "group-focus-visible/button:ml-0 group-focus-visible/button:w-4 group-focus-visible/button:opacity-100",
      )}
    >
      <ArrowRight className="size-4" strokeWidth={2} />
    </span>
  );
}

function isPromiseLike(value: unknown): value is PromiseLike<unknown> {
  return typeof value === "object" && value !== null && typeof (value as PromiseLike<unknown>).then === "function";
}

/**
 * One button for the whole site. Pass `href` and it renders an `<a>` with the same look,
 * so links that should look like buttons never need hand-written classes.
 */
function Button(props: ButtonProps) {
  const {
    className,
    variant,
    size,
    shape,
    loading = false,
    status: statusProp,
    loadingText,
    successText,
    errorText,
    resetAfter = 2000,
    arrow = false,
    children,
    ...rest
  } = props;
  const classes = cn(buttonVariants({ variant, size, shape }), className);

  // Status tracked from the promise returned by onClick. Used only when `status` is not set.
  const [auto, setAuto] = React.useState<ButtonStatus>("idle");
  const timer = React.useRef<number | undefined>(undefined);
  const mounted = React.useRef(true);
  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  const status: ButtonStatus = loading ? "loading" : (statusProp ?? auto);

  const label =
    status === "loading" ? (loadingText ?? children)
      : status === "success" ? (successText ?? children)
        : status === "error" ? (errorText ?? children)
          : children;

  if (typeof (rest as ButtonAsLink).href === "string") {
    const { href, ...anchor } = rest as Omit<ButtonAsLink, keyof ButtonOwnProps>;
    return (
      <a data-slot="button" data-variant={variant ?? "default"} href={href} className={classes} {...anchor}>
        {children}
        {arrow && <HoverArrow />}
      </a>
    );
  }

  const { disabled, type = "button", onClick, ...button } = rest as Omit<ButtonAsButton, keyof ButtonOwnProps>;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    // Ignore clicks while a result (check or cross) is still showing.
    if (auto !== "idle") return;
    const result: unknown = onClick?.(event);
    if (statusProp !== undefined || !isPromiseLike(result)) return;

    setAuto("loading");
    const finish = (next: ButtonStatus) => {
      if (!mounted.current) return;
      setAuto(next);
      timer.current = window.setTimeout(() => {
        if (mounted.current) setAuto("idle");
      }, resetAfter);
    };
    Promise.resolve(result).then(
      () => finish("success"),
      () => finish("error"),
    );
  };

  return (
    <button
      data-slot="button"
      data-variant={variant ?? "default"}
      data-status={status}
      type={type}
      disabled={disabled || status === "loading"}
      aria-busy={status === "loading" || undefined}
      aria-live="polite"
      className={classes}
      onClick={handleClick}
      {...button}
    >
      {status === "loading" && <Loader2 className="animate-spin" aria-hidden />}
      {status === "success" && <Check strokeWidth={2.5} aria-hidden />}
      {status === "error" && <X strokeWidth={2.5} aria-hidden />}
      {label}
      {arrow && status === "idle" && <HoverArrow />}
    </button>
  );
}

export { Button, buttonVariants };
export type { ButtonProps, ButtonStatus };
