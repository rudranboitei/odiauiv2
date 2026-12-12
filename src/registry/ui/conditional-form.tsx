"use client";
import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

type Values = Record<string, string | boolean>;

type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "number" | "textarea" | "select" | "radio" | "checkbox";
  options?: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
  help?: string;
  /** The field is shown only while this returns true. Hidden fields are dropped from the submitted values. */
  when?: (values: Values) => boolean;
};

type ConditionalFormProps = {
  fields: Field[];
  defaultValues?: Values;
  onSubmit?: (values: Values) => void;
  submitLabel?: string;
  className?: string;
};

const control = "h-10 w-full rounded-lg border bg-background px-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 aria-invalid:border-destructive";

function ConditionalForm({ fields, defaultValues = {}, onSubmit, submitLabel = "Submit", className }: ConditionalFormProps) {
  const [values, setValues] = React.useState<Values>(() => Object.fromEntries(fields.map((f) => [f.name, defaultValues[f.name] ?? (f.type === "checkbox" ? false : "")])));
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const visible = fields.filter((f) => !f.when || f.when(values));
  const set = (name: string, v: string | boolean) => { setValues((x) => ({ ...x, [name]: v })); setErrors((e) => ({ ...e, [name]: "" })); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    for (const f of visible) {
      const v = values[f.name];
      if (f.required && (v === "" || v === false)) errs[f.name] = `${f.label} is required`;
      else if (f.type === "email" && v && !/^\S+@\S+\.\S+$/.test(String(v))) errs[f.name] = "Enter a valid email";
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit?.(Object.fromEntries(visible.map((f) => [f.name, values[f.name]])));
  };

  return (
    <form data-slot="conditional-form" noValidate onSubmit={submit} className={cn("grid w-full max-w-md gap-4", className)}>
      <AnimatePresence initial={false}>
        {visible.map((f) => {
          const id = `cf-${f.name}`;
          const err = errors[f.name];
          return (
            <motion.div key={f.name} layout="position" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
              <div className="grid gap-1.5 p-0.5">
                {f.type === "checkbox" ? (
                  <label htmlFor={id} className="flex items-center gap-2.5 text-sm"><input id={id} type="checkbox" checked={Boolean(values[f.name])} onChange={(e) => set(f.name, e.target.checked)} className="size-4 accent-[var(--primary)]" />{f.label}</label>
                ) : f.type === "radio" ? (
                  <fieldset className="grid gap-2"><legend className="mb-1 text-sm font-medium">{f.label}</legend>
                    {f.options?.map((o) => <label key={o.value} className="flex items-center gap-2.5 text-sm"><input type="radio" name={f.name} checked={values[f.name] === o.value} onChange={() => set(f.name, o.value)} className="size-4 accent-[var(--primary)]" />{o.label}</label>)}
                  </fieldset>
                ) : (
                  <>
                    <label htmlFor={id} className="text-sm font-medium">{f.label}{f.required && <span className="text-destructive"> *</span>}</label>
                    {f.type === "textarea" ? (
                      <textarea id={id} aria-invalid={!!err} placeholder={f.placeholder} value={String(values[f.name])} onChange={(e) => set(f.name, e.target.value)} className={cn(control, "min-h-20 py-2.5")} />
                    ) : f.type === "select" ? (
                      <select id={id} aria-invalid={!!err} value={String(values[f.name])} onChange={(e) => set(f.name, e.target.value)} className={control}>
                        <option value="">Select…</option>{f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    ) : (
                      <input id={id} type={f.type} aria-invalid={!!err} placeholder={f.placeholder} value={String(values[f.name])} onChange={(e) => set(f.name, e.target.value)} className={control} />
                    )}
                  </>
                )}
                {f.help && !err && <p className="text-xs text-muted-foreground">{f.help}</p>}
                {err && <p role="alert" className="text-xs text-destructive">{err}</p>}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
      <button type="submit" className="mt-1 inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/60">{submitLabel}</button>
    </form>
  );
}
export { ConditionalForm, type Field, type Values };
