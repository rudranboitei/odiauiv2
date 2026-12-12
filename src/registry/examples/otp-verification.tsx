"use client";
import { OtpVerification } from "@/components/ui/otp-verification";

export default function OtpVerificationDemo() {
  return (
    <div className="grid gap-2">
      <OtpVerification
        destination="a•••@gmail.com"
        resendSeconds={20}
        onVerify={async (code) => { await new Promise((r) => setTimeout(r, 900)); return code === "123456"; }}
      />
      <p className="text-center text-xs text-muted-foreground">Demo: the right code is <code className="font-mono">123456</code>.</p>
    </div>
  );
}
