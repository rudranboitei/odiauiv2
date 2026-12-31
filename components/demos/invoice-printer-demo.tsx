"use client";

import InvoicePrinter from "@/registry/odiaui/components/invoice-printer";

export function InvoicePrinterDemo() {
  return (
    <div className="flex w-full min-w-0 max-w-full justify-center py-8 [[data-catalog-card]_&]:scale-[0.8] [[data-catalog-card]_&]:py-0">
      <InvoicePrinter />
    </div>
  );
}
