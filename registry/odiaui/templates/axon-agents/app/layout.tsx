import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Axon agents", description: "Autonomous AI agent platform" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="axon-surface bg-neutral-950 font-sans text-neutral-100 antialiased selection:bg-blue-500/30 selection:text-white">{children}</body>
    </html>
  );
}
