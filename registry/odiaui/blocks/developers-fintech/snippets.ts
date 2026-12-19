import type { CodeTab } from "@/components/ui/code-block";

// NOTE: package names, endpoints and keys are placeholders. Replace them with your real API.

export const PAYOUT: CodeTab[] = [
  {
    label: "Node.js",
    code: `import Dunepay from "@dunepay/node";

const dunepay = new Dunepay(process.env.DUNEPAY_KEY);

const payout = await dunepay.payouts.create({
  amount: 4800000, // in paise
  currency: "INR",
  to: "vendor_Kv82xQ",
  rail: "imps",
  reference: "INV-1042",
});

console.log(payout.status); // "settled"`,
  },
  {
    label: "Python",
    code: `import os
import dunepay

dunepay.api_key = os.environ["DUNEPAY_KEY"]

payout = dunepay.Payout.create(
    amount=4800000,
    currency="INR",
    to="vendor_Kv82xQ",
    rail="imps",
    reference="INV-1042",
)

print(payout.status)`,
  },
  {
    label: "PHP",
    code: `<?php
require "vendor/autoload.php";

$dunepay = new \\Dunepay\\Client(getenv("DUNEPAY_KEY"));

$payout = $dunepay->payouts->create([
  "amount"    => 4800000,
  "currency"  => "INR",
  "to"        => "vendor_Kv82xQ",
  "rail"      => "imps",
  "reference" => "INV-1042",
]);

echo $payout->status;`,
  },
  {
    label: "cURL",
    code: `curl https://api.dunepay.example/v1/payouts \\
  -H "Authorization: Bearer $DUNEPAY_KEY" \\
  -H "Idempotency-Key: inv-1042" \\
  -d amount=4800000 \\
  -d currency=INR \\
  -d to=vendor_Kv82xQ \\
  -d rail=imps \\
  -d reference=INV-1042`,
  },
];

export const INSTALL: CodeTab[] = [
  { label: "npm", code: "npm install @dunepay/node" },
  { label: "bun", code: "bun add @dunepay/node" },
  { label: "pip", code: "pip install dunepay" },
  { label: "Composer", code: "composer require dunepay/dunepay-php" },
  { label: "Go", code: "go get github.com/dunepay/dunepay-go" },
];

export const AUTH: CodeTab[] = [
  {
    label: "Node.js",
    code: `# .env  (use dp_test_ keys in the sandbox)
DUNEPAY_KEY=dp_test_51Hq...

// server only, never ship the key to the browser
import Dunepay from "@dunepay/node";
export const dunepay = new Dunepay(process.env.DUNEPAY_KEY);`,
  },
  {
    label: "Python",
    code: `# .env  (use dp_test_ keys in the sandbox)
DUNEPAY_KEY=dp_test_51Hq...

import os
import dunepay
dunepay.api_key = os.environ["DUNEPAY_KEY"]`,
  },
  {
    label: "cURL",
    code: `# every request carries your secret key
curl https://api.dunepay.example/v1/balance \\
  -H "Authorization: Bearer dp_test_51Hq..."`,
  },
];

export const WEBHOOK: CodeTab[] = [
  {
    label: "Node.js",
    code: `// app/api/dunepay/route.ts
import { dunepay } from "@/lib/dunepay";

export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get("dunepay-signature")!;

  const event = dunepay.webhooks.verify(body, sig, process.env.DUNEPAY_WEBHOOK_SECRET!);

  if (event.type === "payout.settled") {
    // mark the invoice as paid
  }
  return new Response("ok");
}`,
  },
  {
    label: "Python",
    code: `@app.post("/webhooks/dunepay")
def dunepay_webhook():
    payload = request.get_data()
    sig = request.headers["Dunepay-Signature"]

    event = dunepay.Webhook.verify(payload, sig, WEBHOOK_SECRET)

    if event.type == "payout.settled":
        mark_invoice_paid(event.data.reference)
    return "ok"`,
  },
];
