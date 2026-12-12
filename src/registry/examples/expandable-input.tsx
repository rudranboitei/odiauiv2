"use client";
import * as React from "react";
import { ExpandableInput } from "@/components/ui/expandable-input";

export default function ExpandableInputDemo() {
  const [last, setLast] = React.useState("");
  return (
    <div className="grid justify-items-center gap-3">
      <ExpandableInput placeholder="Search the docs…" onSubmit={setLast} />
      <p className="h-4 text-xs text-muted-foreground">{last && `Searched for “${last}”`}</p>
    </div>
  );
}
