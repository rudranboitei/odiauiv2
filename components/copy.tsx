"use client";
import { useState } from "react";

export function Copy({ text, label = "Copy", className = "absolute right-2 top-2 rounded-full border border-line bg-bg px-3 py-1 text-xs" }:
  { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<string>();
  async function copy() {
    try { await navigator.clipboard.writeText(text); setState("Copied"); }
    catch { setState("Copy failed"); }
    setTimeout(() => setState(undefined), 1500);
  }
  return <button onClick={copy} className={className}>{state ?? label}</button>;
}
