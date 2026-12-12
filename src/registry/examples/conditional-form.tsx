"use client";
import * as React from "react";
import { ConditionalForm } from "@/components/ui/conditional-form";

export default function ConditionalFormDemo() {
  const [out, setOut] = React.useState<string>("");
  return (
    <div className="grid w-full max-w-md gap-4">
      <ConditionalForm
        submitLabel="Send request"
        onSubmit={(v) => setOut(JSON.stringify(v, null, 2))}
        fields={[
          { name: "email", label: "Work email", type: "email", required: true, placeholder: "you@company.com" },
          { name: "topic", label: "What do you need?", type: "select", required: true, options: [{ value: "sales", label: "Talk to sales" }, { value: "support", label: "Get support" }, { value: "other", label: "Something else" }] },
          { name: "seats", label: "How many seats?", type: "number", placeholder: "25", when: (v) => v.topic === "sales", help: "Teams over 50 get a dedicated manager." },
          { name: "urgent", label: "This is blocking production", type: "checkbox", when: (v) => v.topic === "support" },
          { name: "incident", label: "Incident ID", type: "text", required: true, when: (v) => v.topic === "support" && v.urgent === true },
          { name: "details", label: "Tell us more", type: "textarea", when: (v) => v.topic === "other" || v.topic === "support" },
        ]}
      />
      {out && <pre className="overflow-auto rounded-xl border bg-muted/40 p-3 font-mono text-xs">{out}</pre>}
    </div>
  );
}
