import { JsonExplorer } from "@/components/ui/json-explorer";

const data = {
  id: "evt_1QxZ",
  object: "event",
  type: "invoice.paid",
  livemode: false,
  created: 1765360000,
  data: {
    object: {
      id: "in_9f2",
      customer: { id: "cus_81", email: "priya@acme.com", address: { city: "Bengaluru", country: "IN" } },
      lines: [
        { id: "il_1", description: "Pro plan, 5 seats", amount: 14500, currency: "usd" },
        { id: "il_2", description: "Extra storage", amount: 900, currency: "usd" },
      ],
      paid: true,
      discount: null,
    },
  },
};

export default function JsonExplorerDemo() {
  return <JsonExplorer data={data} className="max-w-lg" defaultExpandDepth={2} />;
}
