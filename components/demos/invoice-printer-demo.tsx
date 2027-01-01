"use client";

import { useEffect, useRef } from "react";
import InvoicePrinter, { type InvoicePrinterHandle } from "@/registry/odiaui/components/invoice-printer";

export function InvoicePrinterDemo() {
  const printer = useRef<InvoicePrinterHandle>(null);
  useEffect(() => {
    const t = setTimeout(() => printer.current?.print(), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="flex w-full min-w-0 max-w-full justify-center py-8 [[data-catalog-card]_&]:scale-[0.8] [[data-catalog-card]_&]:py-0">
      <InvoicePrinter ref={printer} />
    </div>
  );
}
