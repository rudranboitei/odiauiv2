"use client";
import { ApiKeyManager } from "@/components/ui/api-key-manager";

export default function ApiKeyManagerDemo() {
  return (
    <ApiKeyManager
      scopes={["read", "write", "admin"]}
      defaultKeys={[
        { id: "1", name: "Production server", prefix: "sk_live_k3j9", createdAt: "2026-09-02T10:00:00Z", lastUsedAt: "2026-12-10T08:30:00Z", scopes: ["read", "write"] },
        { id: "2", name: "CI pipeline", prefix: "sk_live_p81x", createdAt: "2026-11-14T10:00:00Z", scopes: ["read"] },
      ]}
    />
  );
}
