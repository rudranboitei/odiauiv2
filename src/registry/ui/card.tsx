import * as React from "react";
import { cn } from "@/lib/utils";

type CardVariant = "default" | "layered";

type CardProps = React.ComponentProps<"div"> & {
  /**
   * `default`: a classic bordered card.
   * `layered`: a raised panel sitting on a tray. `CardHeader`, `CardContent` and anything
   * else go in the panel; `CardFooter` goes in the tray underneath it.
   * The JSX is the same for both variants, so switching is a one-prop change.
   */
  variant?: CardVariant;
  /** Extra classes for the raised panel (layered only), e.g. a soft gradient background. */
  panelClassName?: string;
};

function Card({ className, variant = "default", panelClassName, children, ...props }: CardProps) {
  if (variant === "layered") {
    const parts = React.Children.toArray(children);
    const isFooter = (c: React.ReactNode) => React.isValidElement(c) && c.type === CardFooter;

    return (
      <div
        data-slot="card"
        data-variant="layered"
        className={cn(
          // The tray is the card itself. Its colour is the plain `muted` token by default;
          // pass e.g. `bg-green-500` in className to colour it.
          "group/card flex flex-col rounded-[1.75rem] bg-muted text-card-foreground shadow-sm ring-1 ring-foreground/5",
          className,
        )}
        {...props}
      >
        <div
          data-slot="card-panel"
          className={cn(
            "relative z-10 flex flex-1 flex-col gap-5 rounded-[1.75rem] bg-card py-6",
            "shadow-[0_1px_2px_rgb(0_0_0/0.05),0_10px_24px_-12px_rgb(0_0_0/0.2)]",
            panelClassName,
          )}
        >
          {parts.filter((c) => !isFooter(c))}
        </div>
        {parts.filter(isFooter)}
      </div>
    );
  }

  return (
    <div
      data-slot="card"
      data-variant="default"
      className={cn("group/card flex flex-col gap-5 rounded-2xl border bg-card py-6 text-card-foreground shadow-sm", className)}
      {...props}
    >
      {children}
    </div>
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("grid auto-rows-min items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto]", className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-title" className={cn("text-lg font-semibold leading-tight tracking-tight", className)} {...props} />;
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-description" className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-action" className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)} {...props} />;
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("px-6", className)} {...props} />;
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center gap-2 px-6",
        // In the layered card the footer is the visible part of the tray, so it gets tray padding.
        "group-data-[variant=layered]/card:px-5 group-data-[variant=layered]/card:py-3.5",
        className,
      )}
      {...props}
    />
  );
}

export { Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter };
export type { CardProps, CardVariant };
