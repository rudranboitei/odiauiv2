"use client";
import * as React from "react";
import { MultiStepForm } from "@/components/ui/multi-step-form";

const field = "h-10 w-full rounded-lg border bg-background px-3.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30";

export default function MultiStepFormDemo() {
  const [v, setV] = React.useState({ name: "", email: "", company: "", plan: "pro" });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV((x) => ({ ...x, [k]: e.target.value }));
  return (
    <MultiStepForm
      submitLabel="Create account"
      onComplete={async () => { await new Promise((r) => setTimeout(r, 600)); }}
      steps={[
        { id: "you", title: "You", description: "Tell us who you are.", validate: () => (!v.name.trim() ? "Please enter your name." : !/^\S+@\S+\.\S+$/.test(v.email) ? "Enter a valid email address." : undefined),
          content: <div className="grid gap-3"><input aria-label="Name" placeholder="Full name" value={v.name} onChange={set("name")} className={field} /><input aria-label="Email" type="email" placeholder="you@company.com" value={v.email} onChange={set("email")} className={field} /></div> },
        { id: "team", title: "Team", description: "Where do you work?", validate: () => (!v.company.trim() ? "Company name is required." : undefined),
          content: <input aria-label="Company" placeholder="Company" value={v.company} onChange={set("company")} className={field} /> },
        { id: "plan", title: "Plan", description: "You can change this any time.",
          content: <div role="radiogroup" className="grid gap-2">{["starter", "pro", "scale"].map((p) => <label key={p} className="flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm capitalize has-[:checked]:border-primary has-[:checked]:ring-1 has-[:checked]:ring-primary"><input type="radio" name="plan" checked={v.plan === p} onChange={() => setV((x) => ({ ...x, plan: p }))} className="accent-[var(--primary)]" />{p}</label>)}</div> },
      ]}
    />
  );
}
