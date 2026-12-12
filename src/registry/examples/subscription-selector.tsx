"use client";
import { SubscriptionSelector } from "@/components/ui/subscription-selector";

export default function SubscriptionSelectorDemo() {
  return (
    <SubscriptionSelector
      defaultPlan="pro"
      defaultSeats={5}
      plans={[
        { id: "starter", name: "Starter", monthly: 9, yearly: 7, features: ["3 projects", "Community support"], maxSeats: 5 },
        { id: "pro", name: "Pro", monthly: 19, yearly: 15, popular: true, features: ["Unlimited projects", "Priority support", "Audit log"] },
        { id: "scale", name: "Scale", monthly: 39, yearly: 31, minSeats: 10, features: ["SSO and SCIM", "Dedicated manager", "99.99% SLA"] },
      ]}
    />
  );
}
