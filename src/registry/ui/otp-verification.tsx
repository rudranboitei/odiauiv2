"use client";
import * as React from "react";
import { OTPField } from "@base-ui/react/otp-field";
import { CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type OtpVerificationProps = {
  length?: number;
  /** Where the code was sent, shown to the user, e.g. "a•••@gmail.com". */
  destination?: string;
  /** Return true when the code is right. Called automatically when all digits are in. */
  onVerify: (code: string) => Promise<boolean>;
  onResend?: () => void | Promise<void>;
  onVerified?: () => void;
  resendSeconds?: number;
  className?: string;
};

function OtpVerification({ length = 6, destination, onVerify, onResend, onVerified, resendSeconds = 30, className }: OtpVerificationProps) {
  const [value, setValue] = React.useState("");
  const [state, setState] = React.useState<"idle" | "verifying" | "error" | "success">("idle");
  const [left, setLeft] = React.useState(resendSeconds);
  const [shake, setShake] = React.useState(0);

  React.useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  const verify = async (code: string) => {
    setState("verifying");
    let ok = false;
    try { ok = await onVerify(code); } catch { ok = false; }
    if (ok) { setState("success"); onVerified?.(); }
    else { setState("error"); setShake((s) => s + 1); setValue(""); }
  };

  const locked = state === "verifying" || state === "success";

  return (
    <div data-slot="otp-verification" data-state={state} className={cn("grid w-full max-w-sm justify-items-center gap-5 text-center", className)}>
      <span className={cn("flex size-12 items-center justify-center rounded-full border transition-colors", state === "success" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600" : "bg-muted")}>
        {state === "success" ? <CheckCircle2 className="size-6" /> : <ShieldCheck className="size-6" />}
      </span>
      <div>
        <h3 className="text-lg font-semibold tracking-tight">{state === "success" ? "Verified" : "Enter your code"}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{state === "success" ? "You're all set." : `We sent a ${length}-digit code${destination ? ` to ${destination}` : ""}.`}</p>
      </div>

      <OTPField.Root
        key={shake}
        length={length}
        value={value}
        disabled={locked}
        onValueChange={(v) => { setValue(v); if (state === "error") setState("idle"); }}
        onValueComplete={(v) => verify(v)}
        aria-label="One-time code"
        className={cn("flex gap-2", state === "error" && "animate-[odia-shake_0.4s]")}
      >
        {Array.from({ length }).map((_, i) => (
          <OTPField.Input
            key={i}
            className={cn("size-12 rounded-xl border bg-background text-center text-xl font-semibold outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30 disabled:opacity-60", state === "error" && "border-destructive", state === "success" && "border-emerald-500")}
          />
        ))}
      </OTPField.Root>
      <style>{"@keyframes odia-shake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}"}</style>

      <p role="status" aria-live="polite" className={cn("h-5 text-sm", state === "error" ? "text-destructive" : "text-muted-foreground")}>
        {state === "verifying" && <span className="inline-flex items-center gap-1.5"><Loader2 className="size-3.5 animate-spin" /> Checking…</span>}
        {state === "error" && "That code didn't work. Try again."}
      </p>

      {state !== "success" && (
        <button
          type="button"
          disabled={left > 0 || locked}
          onClick={async () => { await onResend?.(); setLeft(resendSeconds); setValue(""); setState("idle"); }}
          className="text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60 disabled:text-muted-foreground disabled:no-underline"
        >
          {left > 0 ? `Resend code in 0:${String(left).padStart(2, "0")}` : "Resend code"}
        </button>
      )}
    </div>
  );
}
export { OtpVerification };
