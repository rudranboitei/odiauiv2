"use client";
import { WebhookViewer, type Delivery } from "@/components/ui/webhook-viewer";

const headers = { "Content-Type": "application/json", "User-Agent": "odia-webhooks/1.0", "X-Signature": "t=1765360000,v1=5257a869e7ecebeda32affa62cdca3fa51cad7e77a0e56ff536d0ce8e108d8bd" };

const deliveries: Delivery[] = [
  { id: "1", event: "invoice.paid", url: "https://api.acme.com/hooks", status: 200, attempt: 1, at: "Dec 10, 9:42 AM", durationMs: 143, requestHeaders: headers, payload: { id: "evt_1", type: "invoice.paid", data: { amount: 14500, currency: "usd", customer: "cus_81" } }, response: '{"received":true}' },
  { id: "2", event: "customer.created", url: "https://api.acme.com/hooks", status: 500, attempt: 3, at: "Dec 10, 9:31 AM", durationMs: 2210, requestHeaders: headers, payload: { id: "evt_2", type: "customer.created", data: { email: "rahul@globex.io" } }, response: '{"error":"database timeout"}' },
  { id: "3", event: "charge.refunded", url: "https://api.acme.com/hooks", status: 0, attempt: 5, at: "Dec 10, 8:57 AM", durationMs: 10000, requestHeaders: headers, payload: { id: "evt_3", type: "charge.refunded", data: { amount: 900 } } },
  { id: "4", event: "invoice.paid", url: "https://api.acme.com/hooks", status: 200, attempt: 1, at: "Dec 9, 6:12 PM", durationMs: 98, requestHeaders: headers, payload: { id: "evt_4", type: "invoice.paid", data: { amount: 4900 } }, response: '{"received":true}' },
];

export default function WebhookViewerDemo() {
  return <WebhookViewer deliveries={deliveries} onRetry={() => new Promise((r) => setTimeout(r, 800))} />;
}
