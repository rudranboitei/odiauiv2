"use client";
import * as React from "react";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Variant = "default" | "layered";
type SampleProps = { variant: Variant };

// Stand-in for a real request, so the buttons below can show loading and success.
const wait = (ms = 1200) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

const fieldClass =
  "h-10 w-full min-w-0 rounded-xl border bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/60";

/* ---------- 1. Pricing: single call to action in the tray ---------- */

const FEATURES = ["Real-time market data", "Advanced charting tools", "On-chain analysis", "API access"];

function PricingCard({ variant }: SampleProps) {
  const layered = variant === "layered";
  return (
    <Card variant={variant} className={cn("w-full max-w-sm", layered && "bg-emerald-500 text-white")}>
      <CardHeader>
        <CardTitle className="text-xl text-card-foreground">Business</CardTitle>
        <CardDescription>Billed yearly</CardDescription>
        <CardAction>
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-background py-1 pl-1 pr-2.5 text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
            <span className="grid size-5 place-items-center rounded-full bg-emerald-500 text-white">
              <Star className="size-3 fill-current" aria-hidden />
            </span>
            Popular
          </span>
        </CardAction>
      </CardHeader>
      <div className="mx-6 h-px bg-border" />
      <CardContent className="space-y-3">
        <p className="text-sm font-medium">Includes</p>
        <ul className="space-y-2.5">
          {FEATURES.map((f) => (
            <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <Check className="size-3" strokeWidth={3} aria-hidden />
              </span>
              {f}
            </li>
          ))}
        </ul>
      </CardContent>
      <CardContent>
        <p className="text-2xl font-semibold tracking-tight">$29</p>
        <p className="text-sm text-muted-foreground">per user / month</p>
      </CardContent>
      <CardFooter>
        <Button
          size="sm"
          variant={layered ? "ghost" : "default"}
          arrow
          loadingText="Upgrading"
          successText="You're on Business"
          onClick={() => wait()}
          className={cn("w-full", layered && "text-white hover:bg-white/15 hover:text-white")}
        >
          Upgrade to Business
        </Button>
      </CardFooter>
    </Card>
  );
}

/* ---------- 2. Invite: a form with two footer buttons ---------- */

const ROLES = [
  { label: "Viewer: can read", value: "viewer" },
  { label: "Member: can edit", value: "member" },
  { label: "Admin: can manage people", value: "admin" },
];

function InviteCard({ variant }: SampleProps) {
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState("member");
  const [sent, setSent] = React.useState(false);

  return (
    <Card variant={variant} className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Invite a teammate</CardTitle>
        <CardDescription>They get an email with a link to join your workspace.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-1.5">
          <label htmlFor={`invite-email-${variant}`} className="text-sm font-medium">
            Email address
          </label>
          <input
            id={`invite-email-${variant}`}
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSent(false);
            }}
            placeholder="name@company.com"
            className={fieldClass}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor={`invite-role-${variant}`} className="text-sm font-medium">
            Role
          </label>
          <Select items={ROLES} value={role} onValueChange={(v) => setRole(v ?? "member")}>
            <SelectTrigger id={`invite-role-${variant}`}>
              <SelectValue placeholder="Choose a role" />
            </SelectTrigger>
            <SelectContent>
              {ROLES.map((r) => (
                <SelectItem key={r.value} value={r.value}>
                  {r.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {sent && (
          <p role="status" className="text-sm text-emerald-600 dark:text-emerald-400">
            Invite sent to {email}.
          </p>
        )}
      </CardContent>
      <CardFooter className="[&>*]:flex-1">
        <Button size="sm" variant="secondary" onClick={() => { setEmail(""); setSent(false); }}>
          Clear
        </Button>
        <Button
          size="sm"
          disabled={!email.includes("@")}
          loadingText="Sending"
          successText="Sent"
          onClick={async () => { await wait(); setSent(true); }}
        >
          Send invite
        </Button>
      </CardFooter>
    </Card>
  );
}

/* ---------- Demo page ---------- */

export default function CardDemo() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-10 p-4 sm:p-6">
      {(["default", "layered"] as const).map((variant) => (
        <section key={variant} className="space-y-4">
          <div className="space-y-1">
            <p className="text-sm font-medium capitalize">{variant}</p>
            <p className="text-sm text-muted-foreground">
              {variant === "default"
                ? "Classic bordered card."
                : "Raised panel on a tray. The footer sits in the tray."}
            </p>
          </div>
          <div className="grid grid-cols-1 items-start justify-items-center gap-6 md:grid-cols-2">
            <PricingCard variant={variant} />
            <InviteCard variant={variant} />
          </div>
        </section>
      ))}
    </div>
  );
}
