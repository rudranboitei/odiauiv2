"use client";
import * as React from "react";
import { Menu, X } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/site-ui/sheet";

export function MobileNav({ links }: { links: { label: string; href: string; external?: boolean }[] }) {
  return (
    <Sheet>
      <SheetTrigger aria-label="Open menu" className="rounded-full p-2 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 lg:hidden">
        <Menu className="size-[18px]" />
      </SheetTrigger>
      <SheetContent side="right">
        <div className="flex items-center justify-between">
          <SheetTitle>Menu</SheetTitle>
          <SheetClose aria-label="Close menu" className="rounded-full p-1.5 hover:bg-muted"><X className="size-4" /></SheetClose>
        </div>
        <nav aria-label="Mobile" className="grid gap-1">
          {links.map((l) => (
            <SheetClose key={l.href} render={<a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})} />} className="rounded-xl px-3 py-2.5 text-base font-medium hover:bg-muted">{l.label}</SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
