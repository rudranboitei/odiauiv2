"use client";
import * as React from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Select built on Base UI. Same parts as the shadcn Select, so it drops into forms
 * the same way. Pass `items` to <Select> so the trigger shows each option's label
 * (not its raw value) before the list is ever opened.
 *
 *   const ROLES = [{ label: "Viewer", value: "viewer" }, { label: "Member", value: "member" }];
 *
 *   <Select items={ROLES} defaultValue="member">
 *     <SelectTrigger><SelectValue placeholder="Choose a role" /></SelectTrigger>
 *     <SelectContent>
 *       {ROLES.map((r) => <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>)}
 *     </SelectContent>
 *   </Select>
 */
const Select = SelectPrimitive.Root;
const SelectGroup = SelectPrimitive.Group;

function SelectValue({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex-1 truncate text-left data-placeholder:text-muted-foreground", className)}
      {...props}
    />
  );
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & { size?: "sm" | "default" }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "flex w-full min-w-0 cursor-pointer select-none items-center justify-between gap-2 whitespace-nowrap rounded-xl border bg-background px-3 text-sm text-foreground outline-none",
        "shadow-[0_1px_2px_rgb(0_0_0/0.05)] transition-[color,background-color,border-color,box-shadow] duration-150",
        "data-[size=default]:h-10 data-[size=sm]:h-9 data-[size=sm]:text-[13px]",
        "hover:bg-accent/50 data-popup-open:border-ring/70",
        "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon className="inline-flex shrink-0 text-muted-foreground transition-transform duration-200 data-popup-open:rotate-180">
        <ChevronDown className="size-4" aria-hidden />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

/**
 * The dropdown. `className` styles the popup; extra props (side, align, sideOffset,
 * alignItemWithTrigger) go to the positioner. By default the list opens just under the
 * trigger. Set `alignItemWithTrigger` to overlap the trigger like a native macOS select.
 */
function SelectContent({
  className,
  children,
  sideOffset = 6,
  align = "start",
  alignItemWithTrigger = false,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Positioner>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        data-slot="select-positioner"
        sideOffset={sideOffset}
        align={align}
        alignItemWithTrigger={alignItemWithTrigger}
        className="z-50 outline-none"
        {...props}
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          className={cn(
            "min-w-[var(--anchor-width)] origin-[var(--transform-origin)] overflow-hidden rounded-2xl border bg-popover text-popover-foreground outline-none",
            "shadow-[0_1px_2px_rgb(0_0_0/0.05),0_12px_32px_-8px_rgb(0_0_0/0.18)]",
            "transition-[transform,opacity] duration-150 ease-out",
            "data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0",
            className,
          )}
        >
          <SelectPrimitive.List className="max-h-[min(var(--available-height),20rem)] overflow-y-auto p-1.5 outline-none">
            {children}
          </SelectPrimitive.List>
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-default select-none items-center gap-2 rounded-lg py-2 pl-8 pr-3 text-sm outline-none",
        "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemIndicator className="absolute left-2.5 inline-flex size-4 items-center justify-center">
        <Check className="size-4" aria-hidden />
      </SelectPrimitive.ItemIndicator>
      <SelectPrimitive.ItemText className="truncate">{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.GroupLabel>) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-3 py-1.5 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}

function SelectSeparator({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("-mx-1.5 my-1.5 h-px bg-border", className)}
      {...props}
    />
  );
}

export { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue };
