"use client";
import * as React from "react";
import { ArrowRight, Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ButtonDemo() {
  const [loading, setLoading] = React.useState(false);
  return (
    <div className="grid justify-items-center gap-8">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button>Label</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="soft">Soft</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="link">Link</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large <ArrowRight /></Button>
        <Button shape="pill"><Plus /> Pill</Button>
        <Button size="icon" aria-label="Download"><Download /></Button>
        <Button size="icon" shape="pill" variant="secondary" aria-label="Add"><Plus /></Button>
      </div>
      <Button
        loading={loading}
        onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1600); }}
      >
        {loading ? "Saving" : "Click to load"}
      </Button>
    </div>
  );
}
